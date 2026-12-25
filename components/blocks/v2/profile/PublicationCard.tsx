/** @format */

import * as React from 'react'
import { PublicationCardProps } from './types'
import { FillText } from './fill-text'
import { hasText } from './has-text'

export function PublicationBlock_L({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: PublicationCardProps
}) {
    const { title, authors, year, type, description, journal } = blockData
    return (
        <div
            onClick={onClick}
            className='flex flex-col  py-2 pr-2 pl-3  w-canvas-block h-[236px] overflow-hidden bg-paper border-border border rounded-lg hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 gap-3.5 items-center w-full'>
                <div className='flex w-full gap-2 items-center text-xs font-medium leading-loose whitespace-nowrap'>
                    {hasText(type) ? (
                        <div className='max-w-[70%] shrink-0 truncate leading-4 px-1 rounded-lg border border-solid border-border text-foreground'>
                            {type}
                        </div>
                    ) : null}
                    <div className='min-w-0 truncate text-muted-foreground'>
                        {year}
                    </div>
                </div>
            </div>
            <div className='flex shrink-0 flex-col mt-1 w-full'>
                <div className='line-clamp-2 break-words text-sm font-bold leading-5 text-foreground'>
                    {title}
                </div>
                <div className='truncate w-full text-xs font-medium leading-loose text-muted-foreground'>
                    {authors}
                </div>
            </div>
            {hasText(description) ? (
                <FillText
                    className='py-1 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-sm leading-tight font-medium text-muted-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            {hasText(journal) ? (
                <div className='flex shrink-0 items-center mt-1 w-full text-xs font-medium leading-loose text-muted-foreground'>
                    <div className='flex min-w-0 items-center'>
                        <div className='flex min-w-0 flex-col items-start'>
                            <div className='flex min-w-0 max-w-full gap-1 items-center'>
                                <svg
                                    className='object-contain shrink-0 w-4 aspect-square text-primary'
                                    width='16'
                                    height='16'
                                    viewBox='0 0 48 48'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                >
                                    <path
                                        d='M8 6C8 4.89543 8.89543 4 10 4H38C39.1046 4 40 4.89543 40 6V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V6Z'
                                        fill='none'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M16 4V44'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M24 12H32'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M24 20H32'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M10 4H22'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M10 44H22'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                </svg>
                                <div className='truncate'>{journal}</div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    )
}
export function PublicationBlock_M({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: PublicationCardProps
}) {
    const { title, authors, year, type, journal } = blockData
    return (
        <div
            onClick={onClick}
            className='flex  flex-col  border-border border py-2 pr-2 pl-3 w-canvas-block h-[140px] overflow-hidden bg-paper rounded-lg hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 gap-3.5 items-center w-full'>
                <div className='flex w-full gap-2 items-center text-xs font-medium leading-loose whitespace-nowrap'>
                    {hasText(type) ? (
                        <div className='max-w-[70%] shrink-0 truncate leading-4 px-1 rounded-lg border border-solid border-border text-foreground'>
                            {type}
                        </div>
                    ) : null}
                    <div className='min-w-0 truncate text-muted-foreground'>
                        {year}
                    </div>
                </div>
            </div>
            <div className='flex min-h-0 flex-1 flex-col mt-1 w-full overflow-hidden'>
                <div className='line-clamp-2 break-words text-sm font-bold leading-5 text-foreground'>
                    {title}
                </div>
                <div className='truncate w-full text-xs font-medium leading-loose text-muted-foreground'>
                    {authors}
                </div>
            </div>

            {hasText(journal) ? (
                <div className='flex shrink-0 items-center mt-1 w-full text-xs font-medium leading-loose text-muted-foreground border-t'>
                    <div className='flex min-w-0 items-center'>
                        <div className='flex min-w-0 flex-col items-start'>
                            <div className='flex min-w-0 max-w-full gap-1 items-center'>
                                <svg
                                    className='object-contain shrink-0 w-4 aspect-square text-primary'
                                    width='16'
                                    height='16'
                                    viewBox='0 0 48 48'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                >
                                    <path
                                        d='M8 6C8 4.89543 8.89543 4 10 4H38C39.1046 4 40 4.89543 40 6V42C40 43.1046 39.1046 44 38 44H10C8.89543 44 8 43.1046 8 42V6Z'
                                        fill='none'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M16 4V44'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M24 12H32'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M24 20H32'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M10 4H22'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                    <path
                                        d='M10 44H22'
                                        stroke='currentColor'
                                        strokeWidth='4'
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                    />
                                </svg>

                                <div className='truncate'>{journal}</div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    )
}
