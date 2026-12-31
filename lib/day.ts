/** The date in Cambodia (UTC+7), such as 2026-12-31. */
export const cambodiaDay = (daysAgo = 0) => new Date(Date.now() + 7 * 3_600_000 - daysAgo * 86_400_000).toISOString().slice(0, 10);
