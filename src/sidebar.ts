import type { StarlightUserConfig } from '@astrojs/starlight/types';

export const sidebar = [
  {
    label: 'Home',
    items: [{ label: 'ScribeWorks documentation', link: '/' }],
  },
  {
    label: 'Get started',
    items: [
      { label: 'What is ScribeWorks', link: '/start/overview/' },
      { label: 'Quick start: Docker', link: '/start/quickstart/' },
      { label: 'Configuration reference', link: '/start/configuration/' },
    ],
  },
  {
    label: 'Using ScribeWorks',
    items: [
      { label: 'The phone app', link: '/using/phone/' },
      { label: 'First-run setup', link: '/using/setup/' },
      { label: 'Use it with the phone locked', link: '/using/locked-phone/' },
      { label: 'The watch remote', link: '/using/watch/' },
      { label: 'The web app', link: '/using/web/' },
      { label: 'Speaker identification', link: '/using/speakers/' },
      { label: 'Speakers found on the phone', link: '/using/speakers-on-phone/' },
      { label: 'Your voice profile', link: '/using/voice-profile/' },
      { label: 'Summaries', link: '/using/summaries/' },
      { label: 'Clean-up and vocabulary', link: '/using/cleanup-vocabulary/' },
      { label: 'Correct a transcript', link: '/using/correct-transcripts/' },
      { label: 'Share a recording', link: '/using/sharing/' },
    ],
  },
  {
    label: 'Running a server',
    items: [
      { label: 'People and sign-in', link: '/admin/people/' },
      { label: 'Sign in through an identity proxy', link: '/admin/identity-proxy/' },
      { label: 'AI models and providers', link: '/admin/ai-models/' },
      { label: 'Transcribing on the server', link: '/admin/server-transcription/' },
      { label: 'Summaries settings and a local model', link: '/admin/summaries/' },
      { label: 'Webhooks', link: '/admin/webhooks/' },
      { label: 'Corrections and the export', link: '/admin/corrections/' },
      { label: 'Voice profiles and the law', link: '/admin/voice-profiles-law/' },
      { label: 'Database and audio storage', link: '/admin/storage/' },
      { label: 'Backups and restore', link: '/admin/backups/' },
      { label: 'Live updates and scaling', link: '/admin/live-updates/' },
    ],
  },
  {
    label: 'AI agents',
    items: [{ label: 'Connect an agent over MCP', link: '/agents/mcp/' }],
  },
] satisfies StarlightUserConfig['sidebar'];
