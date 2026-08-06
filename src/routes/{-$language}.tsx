import { createFileRoute, redirect } from '@tanstack/react-router'

import { HomePage } from '../components/home-page'
import { invitationCopy, parseLanguage } from '../content/invitation'

export const Route = createFileRoute('/{-$language}')({
  params: {
    parse: ({ language }) => {
      const parsedLanguage = parseLanguage(language)

      return parsedLanguage === false
        ? { invalidLanguage: true as const, language: undefined }
        : { language: parsedLanguage }
    },
    stringify: ({ language }) => ({ language }),
  },
  beforeLoad: ({ params }) => {
    if ('invalidLanguage' in params || params.language === 'en') {
      throw redirect({
        to: '/{-$language}',
        params: { language: undefined },
        replace: true,
      })
    }
  },
  head: ({ params }) => {
    const copy = invitationCopy[params.language ?? 'en']

    return {
      meta: [
        { title: copy.metaTitle },
        { name: 'description', content: copy.metaDescription },
      ],
    }
  },
  component: InvitationRoute,
})

function InvitationRoute() {
  const { language = 'en' } = Route.useParams()

  return <HomePage language={language} />
}
