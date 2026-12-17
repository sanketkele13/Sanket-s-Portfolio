import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const projectSchema = z.object({
  category: z.string().min(1),
  status: z.string().min(1),
  tags: fields.tags(),
  title: z.string().min(1),
  description: fields.textarea(),
  image: fields.image(),
  imageAlt: z.string().min(1),
  sourceUrl: fields.url().optional(),
  url: fields.url().optional(),
})

const skillGroupSchema = z.object({
  category: z.string().min(1),
  skills: fields.tags(),
})

const educationSchema = z.object({
  date: z.string().min(1),
  qualification: z.string().min(1),
  institution: z.string().min(1),
  marker: z.string().min(1),
})

export const portfolioSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  heroLineOne: z.string().min(1),
  heroLineTwo: z.string().min(1),
  heroAccent: z.string().min(1),
  intro: fields.textarea(),
  aboutTitle: z.string().min(1),
  aboutAccent: z.string().min(1),
  aboutParagraphs: z.array(fields.textarea()).min(1),
  aboutLink: fields.textarea(),
  email: fields.email(),
  skillsLabel: z.string().min(1),
  skillGroups: z.array(skillGroupSchema).min(1),
  workLabel: z.string().min(1),
  workTitle: z.string().min(1),
  workAccent: z.string().min(1),
  workIntro: fields.textarea(),
  workNoteLabel: z.string().min(1),
  workNote: fields.textarea(),
  projects: z.array(projectSchema).min(1),
  journeyLabel: z.string().min(1),
  journeyTitle: z.string().min(1),
  journeyAccent: z.string().min(1),
  journeyIntro: fields.textarea(),
  education: z.array(educationSchema).min(1),
  contactLabel: z.string().min(1),
  contactNote: z.string().min(1),
  contactTitle: z.string().min(1),
  contactAccent: z.string().min(1),
  contactIntro: fields.textarea(),
  linkedin: fields.url(),
  github: fields.url(),
  footerNote: z.string().min(1),
})

export type PortfolioContent = z.infer<typeof portfolioSchema>

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio',
      body: false,
      titleField: 'name',
      schema: portfolioSchema,
    }),
  },
})
