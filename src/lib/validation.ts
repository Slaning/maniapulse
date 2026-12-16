import type { Tournament } from '../types/tournament';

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

export function tournamentErrors(t: Tournament): string[] {
  const errors: string[] = [];
  if (!validSlug(t.slug)) errors.push('请填写由小写英文、数字和短横线组成的网址标识');
  if (![t.name, t.shortName, t.host, t.summary, t.rankRange, t.format].every((s) => s?.trim()))
    errors.push('请补全名称、简称、主办方、简介、排名限制和赛制');
  if (![t.startDate, t.endDate, t.updatedAt].every(validDate) || t.startDate > t.endDate)
    errors.push('请检查赛程日期和更新日期，结束日期不能早于开始日期');
  const deadline = t.registrationDeadline;
  if (deadline.startsWith('待')) {
    if ((t.statusOverride ?? t.status) === 'open') errors.push('报名中的赛事须填写截止时间');
  } else if (
    !/^\d{4}-\d{2}-\d{2}T\d\d:\d\d(:00(\.000)?)?(Z|[+-]\d\d:\d\d)$/.test(deadline) ||
    !validDate(deadline.slice(0, 10)) ||
    !Number.isFinite(Date.parse(deadline))
  ) {
    errors.push('请填写有效的报名截止时间及其时区');
  } else if (Date.parse(deadline) >= Date.parse(t.endDate) + 86400000) {
    errors.push('报名截止时间不能晚于赛事结束日');
  }
  if (!Object.values(t.links).length || !Object.values(t.links).every(validLink))
    errors.push('请提供有效的赛事链接，包含 https:// 或 http://');
  return errors;
}
