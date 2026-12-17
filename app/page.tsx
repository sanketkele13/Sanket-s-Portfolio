import { Portfolio } from '@/components/portfolio'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entry = await cms.getEntry('portfolio', 'home')

  if (!entry) {
    throw new Error('The portfolio CMS entry is missing. Add .v0-cms/portfolio/home.md to restore the page content.')
  }

  return <Portfolio content={entry.data} />
}
