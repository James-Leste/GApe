/** @format */

import * as React from 'react'
import { SkillsCardProps } from './types'
import { hasText } from './has-text'

export const SkillsBlock_L: React.FC<SkillsCardProps> = ({ categories }) => {
    return (
        <div className='flex flex-col grow gap-2 px-2 py-2.5 text-xs  leading-loose bg-paper rounded-lg border border-solid border-border w-canvas-block h-[236px]'>
            {categories.map((category, index) => (
                <div
                    key={index}
                    className='flex flex-col w-full border-b border-border'
                >
                    <div className='flex flex-col w-full whitespace-nowrap'>
                        <div className='flex items-start w-full text-foreground'>
                            {hasText(category.name) ? (
                                <div className='flex  items-center'>
                                    <div className=' self-stretch leading-4 px-1  rounded-lg font-medium border border-solid border-border'>
                                        {category.name}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                        <div className='flex flex-wrap gap-0.5 items-start self-start mt-1 min-h-[20px] text-muted-foreground'>
                            {category.skills
                                .filter(hasText)
                                .map((skill, skillIndex, skills) => (
                                    <React.Fragment key={skillIndex}>
                                        <div className='leading-4'>{skill}</div>
                                        {skillIndex < skills.length - 1 && (
                                            <div className='leading-4'>|</div>
                                        )}
                                    </React.Fragment>
                                ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export const SkillsBlock_M: React.FC<SkillsCardProps> = ({ categories }) => {
      const categoriesForMedium = [categories[0], categories[categories.length - 1]]
    return (
        <div className='flex flex-col grow gap-2 justify-center px-2 py-2.5  text-xs font-medium leading-loose bg-paper rounded-lg border border-solid border-border   w-canvas-block h-[140px]'>
            {categoriesForMedium.map((category, index) => (
                <div
                    key={index}
                    className='flex flex-col w-full border-b border-border'
                >
                    <div className='flex flex-col w-full whitespace-nowrap'>
                        <div className='flex items-start w-full text-foreground'>
                            {hasText(category.name) ? (
                                <div className='flex  items-center'>
                                    <div className=' self-stretch leading-4 px-1  rounded-lg font-medium border border-solid border-border'>
                                        {category.name}
                                    </div>
                                </div>
                            ) : null}
                        </div>
                        <div className='flex flex-wrap gap-0.5 items-start self-start mt-1 min-h-[20px] text-muted-foreground'>
                            {category.skills
                                .filter(hasText)
                                .map((skill, skillIndex, skills) => (
                                    <React.Fragment key={skillIndex}>
                                        <div className='leading-4'>{skill}</div>
                                        {skillIndex < skills.length - 1 && (
                                            <div className='leading-4'>|</div>
                                        )}
                                    </React.Fragment>
                                ))}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
