/** @format */

import * as React from 'react'
import { ExperienceCardProps } from './types'
import { FillText } from './fill-text'
import { hasText } from './has-text'

export function WorkBlock_L({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ExperienceCardProps
}) {
    const { company, title, location, dateRange, description, logoUrl, type } =
        blockData
    return (
        <div
            onClick={onClick}
            className='flex w-canvas-block h-[236px] flex-col p-2 overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 gap-2 justify-between items-center w-full'>
                <div className='flex min-w-0 flex-1 gap-2 items-center'>
                    {hasText(logoUrl) ? (
                        <img
                            loading='lazy'
                            src={logoUrl}
                            className='object-contain shrink-0 aspect-square w-[38px]'
                            alt={`${company} logo`}
                            onError={(e) => {
                                e.currentTarget.src =
                                    'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/office-building.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL29mZmljZS1idWlsZGluZy5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MzUxMjMzLCJleHAiOjQ5NTA5NTEyMzN9.ien91kErUIhbmJpVP0eWXM8ndbd-x9SwZn1NkaSi8t7Nxoh6tQGGSvElwmaw3X-fUPU-y3Cz-oHQmhG49RksSA'
                            }}
                        />
                    ) : null}
                    <div className='flex min-w-0 flex-col'>
                        <div className='truncate text-xl font-semibold tracking-normal leading-snug text-foreground'>
                            {company}
                        </div>
                        <div className='truncate text-sm font-medium leading-5 text-muted-foreground'>
                            {title}
                        </div>
                    </div>
                </div>
                {hasText(type) ? (
                    <div className='max-w-[35%] shrink-0 truncate text-base leading-7 text-foreground'>
                        {type}
                    </div>
                ) : null}
            </div>
            {hasText(description) ? (
                <FillText
                    className='py-1 mt-1.5 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-sm leading-6 text-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            <div className='flex shrink-0 gap-2 justify-between items-center mt-1.5 w-full text-sm font-medium leading-5'>
                {hasText(location) ? (
                    <div className='flex min-w-0 gap-1 items-center text-foreground'>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 48 48'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                            className='object-contain shrink-0 w-4 aspect-square text-primary'
                        >
                            <path
                                d='M9.85786 32.7574C6.23858 33.8432 4 35.3432 4 37C4 40.3137 12.9543 43 24 43C35.0457 43 44 40.3137 44 37C44 35.3432 41.7614 33.8432 38.1421 32.7574'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M24 35C24 35 37 26.504 37 16.6818C37 9.67784 31.1797 4 24 4C16.8203 4 11 9.67784 11 16.6818C11 26.504 24 35 24 35Z'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M24 22C26.7614 22 29 19.7614 29 17C29 14.2386 26.7614 12 24 12C21.2386 12 19 14.2386 19 17C19 19.7614 21.2386 22 24 22Z'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinejoin='round'
                            />
                        </svg>
                        <div className='truncate'>{location}</div>
                    </div>
                ) : null}
                <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                    {dateRange}
                </div>
            </div>
        </div>
    )
}

export function WorkBlock_M({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ExperienceCardProps
}) {
    const { company, title, location, dateRange, description, logoUrl, type } =
        blockData
    return (
        <div
            onClick={onClick}
            className='flex  flex-col  w-canvas-block h-[140px] gap-1 p-2 overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 gap-1 justify-between items-center w-full'>
                <div className='flex min-w-0 flex-1 gap-2 items-center'>
                    {hasText(logoUrl) ? (
                        <img
                            loading='lazy'
                            src={logoUrl}
                            className='object-contain shrink-0 aspect-square w-[38px] h-[38px]'
                            alt={`${company} logo`}
                            onError={(e) => {
                                e.currentTarget.src =
                                    'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/office-building.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL29mZmljZS1idWlsZGluZy5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MzUxMjMzLCJleHAiOjQ5NTA5NTEyMzN9.ien91kErUIhbmJpVP0eWXM8ndbd-x9SwZn1NkaSi8t7Nxoh6tQGGSvElwmaw3X-fUPU-y3Cz-oHQmhG49RksSA'
                            }}
                        />
                    ) : null}
                    <div className='flex min-w-0 flex-col'>
                        <div className='truncate text-lg font-semibold tracking-normal leading-snug text-foreground'>
                            {company}
                        </div>
                        <div className='truncate text-sm font-medium leading-5 text-muted-foreground'>
                            {title}
                        </div>
                    </div>
                </div>
                {hasText(type) ? (
                    <div className='max-w-[35%] shrink-0 truncate text-base leading-7 text-foreground'>
                        {type}
                    </div>
                ) : null}
            </div>
            {hasText(description) ? (
                <FillText
                    className='py-1 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-sm font-medium leading-4 text-muted-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            <div className='flex shrink-0 gap-2 justify-between items-center w-full text-sm font-medium leading-5'>
                {hasText(location) ? (
                    <div className='flex min-w-0 gap-1 items-center text-foreground'>
                        <svg
                            width='16'
                            height='16'
                            viewBox='0 0 48 48'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                            className='object-contain shrink-0 w-4 aspect-square text-primary'
                        >
                            <path
                                d='M9.85786 32.7574C6.23858 33.8432 4 35.3432 4 37C4 40.3137 12.9543 43 24 43C35.0457 43 44 40.3137 44 37C44 35.3432 41.7614 33.8432 38.1421 32.7574'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M24 35C24 35 37 26.504 37 16.6818C37 9.67784 31.1797 4 24 4C16.8203 4 11 9.67784 11 16.6818C11 26.504 24 35 24 35Z'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinejoin='round'
                            />
                            <path
                                d='M24 22C26.7614 22 29 19.7614 29 17C29 14.2386 26.7614 12 24 12C21.2386 12 19 14.2386 19 17C19 19.7614 21.2386 22 24 22Z'
                                fill='none'
                                stroke='currentColor'
                                strokeWidth='4'
                                strokeLinejoin='round'
                            />
                        </svg>
                        <div className='truncate'>{location}</div>
                    </div>
                ) : null}
                <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                    {dateRange}
                </div>
            </div>
        </div>
    )
}
