/** @format */
'use client'

import { useCallback, useEffect, useRef } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { createClient } from '@/utils/supabase/client'

const CHANGED_EVENT = 'canvas-changed'

const supabase = createClient()

/**
 * Keeps an open canvas up to date with changes made on other devices.
 *
 * After a change is saved, the other devices get an empty "changed" message and
 * reload the canvas from the database, so the message itself is never trusted.
 *
 * `loadLatest` fetches the saved canvas and returns a function that shows it, or
 * undefined if the fetch failed. The function is only called while no local
 * change is running, so a drag is never interrupted or overwritten by older data.
 */
export function useCanvasSync(
    canvasId: string,
    loadLatest: () => Promise<(() => void) | undefined>
) {
    const channelRef = useRef<RealtimeChannel | null>(null)
    const loadLatestRef = useRef(loadLatest)
    loadLatestRef.current = loadLatest

    const localChangesRef = useRef<number>(0)
    // Goes up with every local change, to detect data fetched before it.
    const versionRef = useRef<number>(0)
    const syncNeededRef = useRef<boolean>(false)
    const syncingRef = useRef<boolean>(false)

    const sync = useCallback(async () => {
        syncNeededRef.current = true
        // Wait until the canvas is on screen, so the animation can be seen.
        if (syncingRef.current || document.hidden) return
        syncingRef.current = true
        try {
            while (syncNeededRef.current && localChangesRef.current === 0) {
                syncNeededRef.current = false
                const version = versionRef.current
                const show = await loadLatestRef.current()
                if (version !== versionRef.current) {
                    syncNeededRef.current = true
                } else {
                    show?.()
                }
            }
        } catch (error) {
            console.error('Error syncing canvas:', error)
        } finally {
            syncingRef.current = false
        }
    }, [])

    /** Call before a local change starts. Pair it with `endLocalChange`. */
    const startLocalChange = useCallback(() => {
        localChangesRef.current += 1
        versionRef.current += 1
    }, [])

    /** Call once the change is saved, or abandoned with `saved: false`. */
    const endLocalChange = useCallback(
        ({ saved }: { saved: boolean }) => {
            localChangesRef.current -= 1
            if (saved) {
                channelRef.current
                    ?.send({
                        type: 'broadcast',
                        event: CHANGED_EVENT,
                        payload: {},
                    })
                    .catch((error) =>
                        console.error('Error announcing canvas change:', error)
                    )
            }
            if (syncNeededRef.current) sync()
        },
        [sync]
    )

    useEffect(() => {
        const channel = supabase
            .channel(`canvas:${canvasId}`)
            .on('broadcast', { event: CHANGED_EVENT }, () => {
                sync()
            })
            .subscribe((status) => {
                // Also runs after a reconnect, to pick up anything missed.
                if (status === 'SUBSCRIBED') sync()
            })
        channelRef.current = channel

        // Also covers phones and laptops, which drop the connection while asleep.
        const syncWhenVisible = () => {
            if (document.visibilityState === 'visible') sync()
        }
        document.addEventListener('visibilitychange', syncWhenVisible)

        return () => {
            document.removeEventListener('visibilitychange', syncWhenVisible)
            channelRef.current = null
            supabase.removeChannel(channel)
        }
    }, [canvasId, sync])

    return { startLocalChange, endLocalChange }
}
