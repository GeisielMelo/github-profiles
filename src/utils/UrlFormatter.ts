export const UrlFormatter = (url: string): string =>
  /^https?:\/\//.test(url) ? url : `https://${url}`;
