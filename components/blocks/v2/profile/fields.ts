/** @format */

import type {
    EducationCardProps,
    ExperienceCardProps,
    ProfileCardProps,
    ProjectCardProps,
    PublicationCardProps,
} from './types'

export type FieldInputType =
    | 'text'
    | 'textarea'
    | 'image'
    | 'dateRange'
    | 'email'
    | 'tel'
    | 'url'
    | 'tags'

export interface BlockField<Key extends string = string> {
    /** Key in the block's stored `content`. */
    key: Key
    label: string
    type: FieldInputType
    required: boolean
    placeholder?: string
    /** Characters that fit in the large block before the card shows "…". */
    softLimit?: number
}

type FieldsOf<Props> = BlockField<Extract<keyof Props, string>>[]

export type BlockTemplateName =
    'Info' | 'Education' | 'Work' | 'Project' | 'Publication'

/** Edit form fields per block type, in the order they are shown. */
export const blockFields: {
    Info: FieldsOf<ProfileCardProps>
    Education: FieldsOf<EducationCardProps>
    Work: FieldsOf<ExperienceCardProps>
    Project: FieldsOf<ProjectCardProps>
    Publication: FieldsOf<PublicationCardProps>
} = {
    Info: [
        {
            key: 'name',
            label: 'Full name',
            type: 'text',
            required: true,
            placeholder: 'Jane Doe',
        },
        {
            key: 'title',
            label: 'Headline',
            type: 'text',
            required: false,
            placeholder: 'Software developer',
        },
        {
            key: 'image',
            label: 'Photo',
            type: 'image',
            required: false,
            placeholder: 'https://example.com/photo.jpg',
        },
        {
            key: 'imageUrl',
            label: 'Alternative photo',
            type: 'image',
            required: false,
            placeholder: 'https://example.com/photo.jpg',
        },
        {
            key: 'description',
            label: 'About you',
            type: 'textarea',
            required: false,
            placeholder: 'A short summary of who you are and what you do',
            softLimit: 130,
        },
        {
            key: 'tags',
            label: 'Skills',
            type: 'tags',
            required: false,
            placeholder: 'Add a skill',
        },
        {
            key: 'email',
            label: 'Email',
            type: 'email',
            required: false,
            placeholder: 'jane@example.com',
        },
        {
            key: 'phone',
            label: 'Phone',
            type: 'tel',
            required: false,
            placeholder: '+358 40 123 4567',
        },
        {
            key: 'location',
            label: 'Location',
            type: 'text',
            required: false,
            placeholder: 'Helsinki, Finland',
        },
        {
            key: 'url',
            label: 'Website',
            type: 'url',
            required: false,
            placeholder: 'https://example.com',
        },
        {
            key: 'linkedin',
            label: 'LinkedIn',
            type: 'text',
            required: false,
            placeholder: 'LinkedIn username',
        },
        {
            key: 'github',
            label: 'GitHub',
            type: 'text',
            required: false,
            placeholder: 'GitHub username',
        },
        {
            key: 'x',
            label: 'X (Twitter)',
            type: 'text',
            required: false,
            placeholder: '@username',
        },
    ],
    Education: [
        {
            key: 'institution',
            label: 'School or university',
            type: 'text',
            required: true,
            placeholder: 'University of Helsinki',
        },
        {
            key: 'logoUrl',
            label: 'Logo',
            type: 'image',
            required: false,
            placeholder: 'https://example.com/logo.png',
        },
        {
            key: 'degree',
            label: 'Degree',
            type: 'text',
            required: true,
            placeholder: 'Bachelor of Science',
        },
        {
            key: 'field',
            label: 'Field of study',
            type: 'text',
            required: false,
            placeholder: 'Computer Science',
        },
        {
            key: 'minor',
            label: 'Minor',
            type: 'text',
            required: false,
            placeholder: 'Mathematics',
        },
        {
            key: 'gpa',
            label: 'GPA',
            type: 'text',
            required: false,
            placeholder: '3.8',
        },
        {
            key: 'location',
            label: 'Location',
            type: 'text',
            required: false,
            placeholder: 'Helsinki, Finland',
        },
        {
            key: 'dateRange',
            label: 'Date range',
            type: 'dateRange',
            required: true,
            placeholder: 'Sep 2019 - Jun 2023',
        },
        {
            key: 'description',
            label: 'Description',
            type: 'textarea',
            required: false,
            placeholder: 'Courses, thesis, achievements',
            softLimit: 170,
        },
    ],
    Work: [
        {
            key: 'company',
            label: 'Company',
            type: 'text',
            required: true,
            placeholder: 'Acme Inc.',
        },
        {
            key: 'logoUrl',
            label: 'Logo',
            type: 'image',
            required: false,
            placeholder: 'https://example.com/logo.png',
        },
        {
            key: 'title',
            label: 'Job title',
            type: 'text',
            required: true,
            placeholder: 'Software developer',
        },
        {
            key: 'type',
            label: 'Employment type',
            type: 'text',
            required: false,
            placeholder: 'Full-time',
        },
        {
            key: 'location',
            label: 'Location',
            type: 'text',
            required: false,
            placeholder: 'Helsinki, Finland',
        },
        {
            key: 'dateRange',
            label: 'Date range',
            type: 'dateRange',
            required: true,
            placeholder: 'Sep 2023 - Present',
        },
        {
            key: 'description',
            label: 'Description',
            type: 'textarea',
            required: false,
            placeholder: 'What you did and achieved',
            softLimit: 160,
        },
    ],
    Project: [
        {
            key: 'project',
            label: 'Project name',
            type: 'text',
            required: true,
            placeholder: 'Portfolio website',
        },
        {
            key: 'Heyperlink',
            label: 'Project link',
            type: 'url',
            required: false,
            placeholder: 'https://example.com',
        },
        {
            key: 'role',
            label: 'Your role',
            type: 'text',
            required: false,
            placeholder: 'Lead developer',
        },
        {
            key: 'company',
            label: 'Organization',
            type: 'text',
            required: false,
            placeholder: 'Acme Inc.',
        },
        {
            key: 'image',
            label: 'Logo',
            type: 'image',
            required: false,
            placeholder: 'https://example.com/logo.png',
        },
        {
            key: 'type',
            label: 'Project type',
            type: 'text',
            required: false,
            placeholder: 'Personal project',
        },
        {
            key: 'location',
            label: 'Location',
            type: 'text',
            required: false,
            placeholder: 'Helsinki, Finland',
        },
        {
            key: 'dateRange',
            label: 'Date range',
            type: 'dateRange',
            required: false,
            placeholder: 'Jan 2024 - Mar 2024',
        },
        {
            key: 'description',
            label: 'Description',
            type: 'textarea',
            required: false,
            placeholder: 'What the project does and what you built',
            softLimit: 130,
        },
    ],
    Publication: [
        {
            key: 'title',
            label: 'Title',
            type: 'text',
            required: true,
            placeholder: 'Title of the paper',
        },
        {
            key: 'authors',
            label: 'Authors',
            type: 'text',
            required: true,
            placeholder: 'Jane Doe, John Smith',
        },
        {
            key: 'journal',
            label: 'Journal or conference',
            type: 'text',
            required: false,
            placeholder: 'Journal of Examples',
        },
        {
            key: 'year',
            label: 'Year',
            type: 'text',
            required: true,
            placeholder: '2024',
        },
        {
            key: 'type',
            label: 'Publication type',
            type: 'text',
            required: false,
            placeholder: 'Journal article',
        },
        {
            key: 'description',
            label: 'Summary',
            type: 'textarea',
            required: false,
            placeholder: 'A short summary of the work',
            softLimit: 250,
        },
    ],
}

function humanizeKey(key: string) {
    const words = key
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/[_-]+/g, ' ')
        .trim()
        .toLowerCase()
    return words.charAt(0).toUpperCase() + words.slice(1)
}

/**
 * Fields to edit for a stored block: the schema fields the block has, in
 * schema order, then any keys the schema doesn't know. Saving replaces the
 * whole `content`, so every stored key must stay in the form.
 */
export function getBlockFields(
    templateName: string,
    content: object
): BlockField[] {
    const schema: BlockField[] =
        templateName in blockFields
            ? blockFields[templateName as BlockTemplateName]
            : []
    const keys = Object.keys(content)
    const known = schema.filter((field) => keys.includes(field.key))
    const unknown = keys
        .filter((key) => !schema.some((field) => field.key === key))
        .map((key): BlockField => ({
            key,
            label: humanizeKey(key),
            type: key.toLowerCase() === 'tags' ? 'tags' : 'text',
            required: false,
        }))
    return [...known, ...unknown]
}
