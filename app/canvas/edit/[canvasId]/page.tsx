/** @format */

import App from '@/app/canvas/mixed-size-lists'

export default async function EditCanvasPage({
    params,
}: {
    params: Promise<{ canvasId: string }>
}) {
    const { canvasId } = await params

    return (
        <div className='h-full'>
            <App canvas_id={canvasId}></App>
        </div>
    )
}
