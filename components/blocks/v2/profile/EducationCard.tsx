/** @format */

import * as React from 'react'
import { EducationCardProps } from './types'
import { FillText } from './fill-text'
import { hasText } from './has-text'

export function EduBlock_L({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: EducationCardProps
}) {
    const {
        logoUrl,
        institution,
        location,
        dateRange,
        description,
        field,
        degree,
        gpa,
        minor,
    } = blockData
    return (
        <div
            onClick={onClick}
            className='flex flex-col gap-1 p-2  w-canvas-block h-[236px] overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 flex-row w-full'>
                <div className='flex min-w-0 gap-2 items-center w-full'>
                    {hasText(logoUrl) ? (
                        <img
                            loading='lazy'
                            src={logoUrl}
                            className='object-contain shrink-0 h-12 w-12'
                            alt={`${institution} logo`}
                            onError={(e) => {
                                e.currentTarget.src =
                                    'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/university.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL3VuaXZlcnNpdHkucG5nIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NzM1MTIzMywiZXhwIjo0OTUwOTUxMjMzfQ.oKMthzaiyZ2v16HsS57xNej7x-Z2YvTT1ApEWv7-LKFIAeiQuX3lqxE2erAREymktmsbitAxMxdLpUO-6dEYDg'
                            }}
                        />
                    ) : null}
                    <div className='flex min-w-0 flex-col w-full'>
                        <div className='truncate text-xl font-semibold tracking-normal leading-snug text-foreground'>
                            {institution}
                        </div>
                        <div className='flex gap-2 justify-between text-sm font-medium leading-5'>
                            {hasText(location) ? (
                                <div className='truncate text-muted-foreground'>
                                    {location}
                                </div>
                            ) : null}
                            <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                                {dateRange}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {hasText(description) ? (
                <FillText
                    className='py-2 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-base font-medium text-muted-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            <div className='flex shrink-0 flex-col w-full text-sm text-muted-foreground'>
                <div className='flex min-w-0 gap-3.5 items-baseline w-full'>
                    {hasText(field) ? (
                        <div className='min-w-0 truncate text-xl font-semibold leading-snug text-foreground'>
                            {field}
                        </div>
                    ) : null}
                    <div className='min-w-0 shrink-[2] truncate'>{degree}</div>
                    {hasText(gpa) ? (
                        <div className='max-w-[25%] shrink-0 truncate'>
                            {gpa}
                        </div>
                    ) : null}
                </div>
                {hasText(minor) ? (
                    <div className='truncate leading-5'>Minor in {minor}</div>
                ) : null}
            </div>
        </div>
    )
}

export function EduBlock_M({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: EducationCardProps
}) {
    const {
        logoUrl,
        institution,
        location,
        dateRange,
        description,
        field,
        degree,
        gpa,
        minor,
    } = blockData
    return (
        <div
            onClick={onClick}
            className='flex flex-col gap-1  p-2 w-canvas-block h-[140px] overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 justify-between items-center w-full'>
                <div className='flex min-w-0 gap-1 items-center w-full'>
                    {hasText(logoUrl) ? (
                        <img
                            loading='lazy'
                            src={logoUrl}
                            className='object-contain shrink-0 aspect-[1.36] w-[38px]'
                            alt={`${institution} logo`}
                            onError={(e) => {
                                e.currentTarget.src =
                                    'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/university.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL3VuaXZlcnNpdHkucG5nIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NzM1MTIzMywiZXhwIjo0OTUwOTUxMjMzfQ.oKMthzaiyZ2v16HsS57xNej7x-Z2YvTT1ApEWv7-LKFIAeiQuX3lqxE2erAREymktmsbitAxMxdLpUO-6dEYDg'
                            }}
                        />
                    ) : null}
                    <div className='flex min-w-0 flex-col w-full px-1'>
                        <div className='truncate text-base font-semibold tracking-normal leading-5 text-foreground'>
                            {institution}
                        </div>
                        <div className='flex gap-2 justify-between w-full text-sm font-medium leading-5'>
                            {hasText(location) ? (
                                <div className='truncate text-muted-foreground'>
                                    {location}
                                </div>
                            ) : null}
                            <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                                {dateRange}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {hasText(description) ? (
                <FillText
                    className='py-1 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-sm font-medium leading-4 text-muted-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            <div className='flex shrink-0 flex-col w-full text-sm text-muted-foreground'>
                <div className='flex min-w-0 gap-3.5 items-baseline w-full leading-5'>
                    {hasText(field) ? (
                        <div className='min-w-0 truncate text-base font-semibold text-foreground'>
                            {field}
                        </div>
                    ) : null}
                    <div className='min-w-0 shrink-[2] truncate'>{degree}</div>
                    {hasText(gpa) ? (
                        <div className='max-w-[25%] shrink-0 truncate'>
                            {gpa}
                        </div>
                    ) : null}
                </div>
                {hasText(minor) ? (
                    <div className='truncate leading-5'>Minor in {minor}</div>
                ) : null}
            </div>
        </div>
    )
}
