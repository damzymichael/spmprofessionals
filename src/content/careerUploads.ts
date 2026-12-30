/** Shared by the form and the server. Vercel rejects requests above about 4.5 MB, so stay below that. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024
export const UPLOAD_TOO_LARGE = 'Your files are too large. Together they must be 4 MB or smaller.'
