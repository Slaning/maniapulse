import type { Locale } from '../i18n/index.ts';
import type { Tournament } from '../types/tournament';
import { t as msg } from '../i18n/ui.ts';

export function validDate(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}

export function validSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function validLink(url: string) {
  return /^https?:\/\//i.test(url) && URL.canParse(url);
}

export function tournamentErrors(t: Tournament, locale: Locale = 'zh'): string[] {
  const errors: string[] = [];
  if (!validSlug(t.slug)) errors.push(msg(locale, 'validation.slug'));
  if (![t.name, t.shortName, t.host, t.summary, t.rankRange, t.format].every((s) => s?.trim()))
    errors.push(msg(locale, 'validation.required'));
  if (![t.startDate, t.endDate, t.updatedAt].every(validDate) || t.startDate > t.endDate)
    errors.push(msg(locale, 'validation.dates'));
  const deadline = t.registrationDeadline;
  if (deadline.startsWith('待')) {
    if ((t.statusOverride ?? t.status) === 'open') errors.push(msg(locale, 'validation.deadlineTbd'));
  } else if (
    !/^\d{4}-\d{2}-\d{2}T\d\d:\d\d(:00(\.000)?)?(Z|[+-]\d\d:\d\d)$/.test(deadline) ||
    !validDate(deadline.slice(0, 10)) ||
    !Number.isFinite(Date.parse(deadline))
  ) {
    errors.push(msg(locale, 'validation.deadlineFormat'));
  } else if (Date.parse(deadline) >= Date.parse(t.endDate) + 86400000) {
    errors.push(msg(locale, 'validation.deadlineLate'));
  }
  if (!Object.values(t.links).length || !Object.values(t.links).every(validLink))
    errors.push(msg(locale, 'validation.links'));
  return errors;
}
