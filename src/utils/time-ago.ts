export function timeAgo(date: Date): string {
	const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

	const intervals: [number, string, string][] = [
		[31_536_000, "año", "años"],
		[2_592_000, "mes", "meses"],
		[604_800, "semana", "semanas"],
		[86_400, "día", "días"],
		[3_600, "hora", "horas"],
		[60, "minuto", "minutos"],
		[1, "segundo", "segundos"],
	];

	for (const [seconds_in_unit, singular, plural] of intervals) {
		const count = Math.floor(seconds / seconds_in_unit);
		if (count >= 1) {
			return `hace ${count} ${count === 1 ? singular : plural}`;
		}
	}

	return "ahora mismo";
}
