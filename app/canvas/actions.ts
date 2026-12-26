/** @format */

import { createClient } from '@/utils/supabase/client'

import { BlockMap, Template } from '@/types/dbtypes'

const supabase = createClient()

//done
export const getCanvasByUserId = async (userId: string) => {
    const { data: canvas } = await supabase
        .from('canvas')
        .select('*')
        .eq('userId', userId)
    return canvas
}

//done
export const getBlock = async (canvas_id: string, blockMap: BlockMap) => {
    const { data: infoBlock, error } = await supabase
        .from('blocks')
        .select('*')
        .eq('canvas_id', canvas_id)
    if (error) {
        console.error('Error fetching blocks:', error)
        return
    }
    const newBlockMap: BlockMap = new Map(blockMap)
    newBlockMap.set(canvas_id, infoBlock)
    //console.log(newBlockMap)
    return newBlockMap
}

export const getBlockById = async (block_id: string) => {
    const { data, error } = await supabase
        .from('blocks')
        .select('*')
        .eq('id', block_id)
    if (error) {
        console.error('Error fetching blocks:', error)
        return
    }
    if (data && data.length === 1) {
        return data[0]
    }
}

export const getBlocksByIds = async (block_ids: string[]) => {
    const { data, error } = await supabase
        .from('blocks')
        .select('*')
        .in('id', block_ids)
    if (error) {
        console.error('Error fetching blocks:', error)
        return
    }
    return data
}

//done
export const addBlock = async (
    canvas_id: string,
    user_id: string,
    templateId: string,
    content: object,
    column: number,
    template_name: string,
    isBig: boolean
) => {
    const { data, error } = await supabase
        .from('blocks')
        .insert({
            canvas_id: canvas_id,
            template_id: templateId,
            content: content,
            column: column,
            user_id: user_id,
            template_name: template_name,
            isBig: isBig,
        })
        .select()
    if (error || !data || data.length !== 1) {
        console.error('Error adding block:', error)
        return
    }
    const blockId: string = data[0].id
    const placed = await insertBlockLocation(canvas_id, blockId, column)
    if (!placed) {
        await supabase.from('blocks').delete().eq('id', blockId)
        return
    }
    return blockId
}

//done
export const insertBlockLocation = async (
    canvas_id: string,
    block_id: string,
    column: number
) => {
    const { data: data, error } = await supabase
        .from('blockColumn')
        .select('blocks')
        .eq('canvas_id', canvas_id)
        .eq('column', column)
    if (error) {
        console.error('Error fetching blockMap:', error)
        return false
    }

    if (data && data.length > 0) {
        //await supabase.from('blockMap').update({})

        const current_list: string[] = data[0].blocks
        console.log(current_list)
        current_list.push(block_id)
        const { error: updateError } = await supabase
            .from('blockColumn')
            .update({
                blocks: current_list,
            })
            .eq('canvas_id', canvas_id)
            .eq('column', column)
        if (updateError) {
            console.error('Error updating blockColumn:', updateError)
            return false
        }
    } else {
        const list: string[] = []
        list.push(block_id)
        //console.log('I am inserting' + block_id + 'into column' + column)
        const { error: insertError } = await supabase
            .from('blockColumn')
            .insert({
                column: column,
                blocks: list,
                canvas_id: canvas_id,
            })
        if (insertError) {
            console.error('Error inserting blockColumn:', insertError)
            return false
        }
    }
    return true
}

//done
//update the whole column
export const updateBlockColumn = async (
    canvas_id: string,
    column: number,
    list: string[]
) => {
    const { data, error } = await supabase
        .from('blockColumn')
        .update({
            blocks: list,
        })
        .eq('canvas_id', canvas_id)
        .eq('column', column)
    if (error) {
        console.error('Error updating blockColumn:', error)
    }
}

// export const updateBlockLocation = async (

// )

// export const getBlockColumn = async (canvas_id: string, column: number) => {
//     const { data: blockMap, error } = await supabase
//         .from('blocks')
//         .select('*')
//         .eq('canvas_id', canvas_id)
//         .eq('column', column)
//     if (error) {
//         console.error('Error fetching blocks:', error)
//         return
//     }
//     //console.log(blockMap)
// }

export const getBlockMap = async (canvas_id: string) => {
    const { data: columns, error } = await supabase
        .from('blockColumn')
        .select('*')
        .eq('canvas_id', canvas_id)
    if (error) {
        console.error('Error fetching blocks:', error)
        return
    }
    return columns
}

//done
//delete block and its location info
export const deleteBlock = async (
    canvas_id: string,
    block_id: string,
    column: number
) => {
    const response = await supabase
        .from('blocks')
        .delete()
        .eq('id', block_id)
        .select('canvas_id')

    const { data, error } = await supabase
        .from('blockColumn')
        .select('blocks')
        .eq('canvas_id', canvas_id)
        .eq('column', column)
    if (error) {
        console.error('Error fetching blockColumn:', error)
    }
    if (data && data.length > 0) {
        const current_list: string[] = data[0].blocks
        console.log(current_list)
        const updated_list = current_list.filter((id) => id !== block_id)
        console.log(updated_list)
        await updateBlockColumn(canvas_id, column, updated_list)
    }
}

export const updateBlock = async (blockId: string, data: object) => {
    const { error } = await supabase
        .from('blocks')
        .update({
            content: data,
        })
        .eq('id', blockId)
    if (error) {
        console.error('Error updating block:', error)
    }
}

//done
export const getTemplates = async () => {
    const { data, error } = await supabase.from('templates').select('*')
    if (error || !data) {
        console.error('Error fetching templates:', error)
        return
    }
    const templateList: Template[] = data
    return data
}

export const addCanvas = async (user_id: string, name: string) => {
    const { data, error } = await supabase
        .from('canvas')
        .insert([{ userId: user_id, name: name }])
        .select()
    if (error) {
        console.error(error)
        //toast.error('Error creating canvas')
        return
    }
    await addDefaultColumns(data[0].id)
    return data
}

export const addDefaultColumns = async (canvas_id: string) => {
    const { data, error } = await supabase
        .from('blockColumn')
        .insert([
            { column: 0, blocks: [], canvas_id: canvas_id },
            { column: 1, blocks: [], canvas_id: canvas_id },
        ])
        .select()
    if (error) {
        console.error(error)
        //toast.error('Error creating canvas')
        return
    }
    console.log('added two columns for canvas: ' + canvas_id)
    return data
}
