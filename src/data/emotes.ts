export const EMOTES = {
  gooning: '01HQXFC5G00003SVFRS0KDHZYN',
  comfi: '01FQYKWTPG0001563XCKBAXBHX',
  innocent: '01GZYP1QT8000B6FWGHT8MB9XS'
} as const;

export type EmoteTag = keyof typeof EMOTES;