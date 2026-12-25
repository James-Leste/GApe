/** @format */

import * as React from 'react'
import { ProjectCardProps } from './types'
import { FillText } from './fill-text'
import { Link2 } from 'lucide-react'
import { BlockLink } from './block-link'
import { hasText } from './has-text'

export function ProjectBlock_L({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ProjectCardProps
}) {
    const {
        project,
        company,
        role,
        location,
        dateRange,
        description,
        image,
        Heyperlink,
    } = blockData
    return (
        <div
            onClick={onClick}
            className='flex w-canvas-block h-[236px] flex-col gap-2 p-2 overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='shrink-0'>
                <div className='flex min-w-0 items-center gap-2'>
                    <div className='truncate text-xl font-semibold'>
                        {project}
                    </div>
                    <BlockLink
                        href={Heyperlink}
                        label='Open project link'
                        className='shrink-0'
                    >
                        <Link2 aria-hidden />
                    </BlockLink>
                </div>

                {hasText(image) || hasText(company) || hasText(role) ? (
                    <div className='flex gap-1 justify-between items-center w-full'>
                        <div className='flex min-w-0 gap-2 items-center'>
                            <div className='flex min-w-0 flex-row gap-2'>
                                {hasText(image) ? (
                                    <img
                                        loading='lazy'
                                        src={image}
                                        className='object-contain shrink-0 aspect-square w-[14px]'
                                        alt={`${company} logo`}
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/project-management.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL3Byb2plY3QtbWFuYWdlbWVudC5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MzUxMjM0LCJleHAiOjQ5NTA5NTEyMzR9.X_x96UwvZK5_xkneF_jsvm_luNu2wtcwfJ-G0z_-qMB_Un7kmaY5GvMKsmj0gWvdaRiKXQg-CPfKkk-of_adGg'
                                        }}
                                    />
                                ) : null}
                                {hasText(company) ? (
                                    <div className='truncate text-sm  tracking-normal leading-snug text-foreground'>
                                        {company}
                                    </div>
                                ) : null}
                                {hasText(company) && hasText(role) ? (
                                    <div className='shrink-0 text-sm  tracking-normal leading-snug'>
                                        |
                                    </div>
                                ) : null}
                                {hasText(role) ? (
                                    <div className='truncate text-sm  tracking-normal leading-snug text-foreground'>
                                        {role}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            {hasText(description) ? (
                <FillText
                    className='py-2 border-t border-b border-solid border-b-gray-300 border-t-gray-300'
                    textClassName='text-base font-medium text-muted-foreground'
                >
                    {description}
                </FillText>
            ) : null}
            {hasText(location) || hasText(dateRange) ? (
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
                    {hasText(dateRange) ? (
                        <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                            {dateRange}
                        </div>
                    ) : null}
                </div>
            ) : null}
        </div>
    )
}
export function ProjectBlock_M({
    onClick,
    blockData,
}: {
    onClick: () => void
    blockData: ProjectCardProps
}) {
    const {
        project,
        company,
        role,
        location,
        dateRange,
        description,
        image,
        Heyperlink,
    } = blockData
    return (
        <div
            onClick={onClick}
            className='flex  flex-col  w-canvas-block h-[140px] gap-1 p-2 overflow-hidden bg-paper rounded-lg border border-solid border-border hover:border-primary hover:shadow-md hover:ring-1 hover:ring-inset hover:ring-primary cursor-pointer'
        >
            <div className='flex shrink-0 flex-col gap-0'>
                <div className='flex min-w-0 items-center gap-2'>
                    <div className='truncate text-lg font-semibold'>
                        {project}
                    </div>
                    <BlockLink
                        href={Heyperlink}
                        label='Open project link'
                        className='shrink-0'
                    >
                        <Link2 aria-hidden />
                    </BlockLink>
                </div>

                {hasText(image) || hasText(company) || hasText(role) ? (
                    <div className='flex gap-2 justify-between items-center w-full'>
                        <div className='flex min-w-0 gap-2 items-center'>
                            <div className='flex min-w-0 flex-row gap-2'>
                                {hasText(image) ? (
                                    <img
                                        loading='lazy'
                                        src={image}
                                        className='object-contain shrink-0 aspect-square w-[14px]'
                                        alt={`${company} logo`}
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                'https://btqhdgynogcvqgbwwste.supabase.co/storage/v1/object/sign/Gape/block_template/project-management.png?token=eyJraWQiOiJiOTJmZDA0Yy02NWZjLTQ0M2ItOTY4YS1mM2Q1ODYzMjEwYjIiLCJhbGciOiJFUzI1NiJ9.eyJ1cmwiOiJHYXBlL2Jsb2NrX3RlbXBsYXRlL3Byb2plY3QtbWFuYWdlbWVudC5wbmciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk3MzUxMjM0LCJleHAiOjQ5NTA5NTEyMzR9.X_x96UwvZK5_xkneF_jsvm_luNu2wtcwfJ-G0z_-qMB_Un7kmaY5GvMKsmj0gWvdaRiKXQg-CPfKkk-of_adGg'
                                        }}
                                    />
                                ) : null}
                                {hasText(company) ? (
                                    <div className='truncate text-sm  tracking-normal leading-snug text-foreground'>
                                        {company}
                                    </div>
                                ) : null}
                                {hasText(company) && hasText(role) ? (
                                    <div className='shrink-0 text-sm  tracking-normal leading-snug'>
                                        |
                                    </div>
                                ) : null}
                                {hasText(role) ? (
                                    <div className='truncate text-sm  tracking-normal leading-snug text-foreground'>
                                        {role}
                                    </div>
                                ) : null}
                            </div>
                        </div>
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
            {hasText(location) || hasText(dateRange) ? (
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
                    {hasText(dateRange) ? (
                        <div className='ml-auto max-w-[70%] shrink-0 truncate text-muted-foreground'>
                            {dateRange}
                        </div>
                    ) : null}
                </div>
            ) : null}
        </div>
    )
}
