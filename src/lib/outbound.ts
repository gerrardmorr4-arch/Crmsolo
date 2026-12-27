// Only these outbound URLs are tracked referral links today. Every other
// vendor link on the site is a plain direct link that earns CRMsolo nothing,
// so it must not be labelled sponsored.
const TRACKED_REFERRAL_PATTERNS = [
  'pipedrive.com/taf/',
  'streak.sjv.io/',
  'engagebay.com?ref=',
];

export function isTrackedReferral(url: string | undefined | null): boolean {
  if (!url) return false;
  return TRACKED_REFERRAL_PATTERNS.some((pattern) => url.includes(pattern));
}

export function outboundRel(url: string | undefined | null): string {
  return isTrackedReferral(url) ? 'sponsored noopener' : 'noopener';
}
