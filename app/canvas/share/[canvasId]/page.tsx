/** @format */

import App from '../share_list'

export default async function ShareCanvasPage({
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
