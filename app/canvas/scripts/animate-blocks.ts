/** @format */

import type { ItemMap } from './types'

const ANIMATION_ID = 'remote-block-move'
const DURATION = 600

const getIds = (columns: ItemMap, key: string) =>
    (columns[key] ?? []).map((item) => item.id)

/** Longest common subsequence: the blocks that kept their order. */
function keptInOrder(before: string[], after: string[]): Set<string> {
    const lengths = Array.from({ length: before.length + 1 }, () =>
        new Array<number>(after.length + 1).fill(0)
    )
    for (let i = before.length - 1; i >= 0; i--) {
        for (let j = after.length - 1; j >= 0; j--) {
            lengths[i][j] =
                before[i] === after[j]
                    ? lengths[i + 1][j + 1] + 1
                    : Math.max(lengths[i + 1][j], lengths[i][j + 1])
        }
    }
    const kept = new Set<string>()
    let i = 0
    let j = 0
    while (i < before.length && j < after.length) {
        if (before[i] === after[j]) {
            kept.add(before[i])
            i++
            j++
        } else if (lengths[i + 1][j] >= lengths[i][j + 1]) {
            i++
        } else {
            j++
        }
    }
    return kept
}

/** Blocks that were picked up and moved, not just pushed aside by another one. */
export function getMovedBlocks(before: ItemMap, after: ItemMap): Set<string> {
    const existing = new Set(
        Object.keys(before).flatMap((key) => getIds(before, key))
    )
    const moved = new Set<string>()
    Object.keys(after).forEach((key) => {
        const ids = getIds(after, key)
        const kept = keptInOrder(getIds(before, key), ids)
        ids.forEach((id) => {
            if (existing.has(id) && !kept.has(id)) moved.add(id)
        })
    })
    return moved
}

function getBlockPositions(sheet: HTMLElement) {
    // Relative to the sheet, so scrolling doesn't count as movement.
    const origin = sheet.getBoundingClientRect()
    const positions = new Map<string, { x: number; y: number }>()
    sheet
        .querySelectorAll<HTMLElement>('[data-rfd-draggable-id]')
        .forEach((element) => {
            const { left, top } = element.getBoundingClientRect()
            positions.set(element.dataset.rfdDraggableId!, {
                x: left - origin.left,
                y: top - origin.top,
            })
        })
    return positions
}

/** Jump to the end of running moves, so the drag library measures real positions. */
export function finishBlockAnimations(sheet: HTMLElement | null) {
    sheet
        ?.getAnimations({ subtree: true })
        .filter((animation) => animation.id === ANIMATION_ID)
        .forEach((animation) => animation.finish())
}

/**
 * Runs `update`, which must change the DOM synchronously, then slides every block
 * from its old place to its new one. Moved blocks are lifted as if dragged.
 */
export function animateBlockChanges(
    sheet: HTMLElement,
    movedBlocks: Set<string>,
    update: () => void
) {
    // Measured mid-animation on purpose: a new change continues from there.
    const before = getBlockPositions(sheet)
    update()
    finishBlockAnimations(sheet)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const after = getBlockPositions(sheet)
    sheet
        .querySelectorAll<HTMLElement>('[data-rfd-draggable-id]')
        .forEach((element) => {
            const id = element.dataset.rfdDraggableId!
            const from = before.get(id)
            const to = after.get(id)!
            const options = {
                id: ANIMATION_ID,
                duration: DURATION,
                easing: 'cubic-bezier(0.2, 0, 0, 1)',
            }
            if (!from) {
                element.animate([{ opacity: 0 }, { opacity: 1 }], options)
                return
            }
            const x = from.x - to.x
            const y = from.y - to.y
            if (Math.abs(x) < 1 && Math.abs(y) < 1) return

            if (!movedBlocks.has(id)) {
                element.animate(
                    [
                        { transform: `translate(${x}px, ${y}px)` },
                        { transform: 'none' },
                    ],
                    options
                )
                return
            }
            const lifted = {
                zIndex: 20,
                borderRadius: '0.5rem',
                boxShadow: '0 12px 24px -6px rgb(0 0 0 / 0.35)',
            }
            element.animate(
                [
                    { ...lifted, transform: `translate(${x}px, ${y}px)` },
                    { ...lifted, transform: 'none', offset: 0.85 },
                    {
                        ...lifted,
                        transform: 'none',
                        boxShadow: '0 0 0 0 rgb(0 0 0 / 0)',
                    },
                ],
                options
            )
        })
}
