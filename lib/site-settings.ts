// Add the official account or public post URL after the user supplies it.
// Leave empty to show the honest preparation state without third-party requests.
export const siteSettings: { xUrl: string; googleFormUrl: string; googleFormHeight: number } = {
  xUrl: 'https://x.com/H_Koda88',
  // Use the full responder URL ending in /viewform, not a forms.gle short link.
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeU2hOqYn_mvqIqOdTuDEG1EJColyzhCTk3oHksoa9Asb54kw/viewform',
  googleFormHeight: 1600,
};
export function getXEmbed(value: string) {
  try { const url = new URL(value);
    if(url.protocol !== 'https:' || !['x.com','www.x.com','twitter.com','www.twitter.com'].includes(url.hostname)) return null;
    const match = url.pathname.match(/^\/([A-Za-z0-9_]{1,15})(?:\/status\/(\d+))?\/?$/);
    if(!match) return null;
    return {href:'https://x.com/'+match[1]+(match[2]?'/status/'+match[2]:''),screenName:match[1],postId:match[2]};
  } catch { return null; }
}
export function getGoogleForm(value: string) {
  try { const url = new URL(value);
    if(url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || !/^\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform$/.test(url.pathname)) return null;
    url.searchParams.set('embedded','true'); return url.toString();
  } catch { return null; }
}
