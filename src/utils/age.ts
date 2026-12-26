/**
 * Calcula a idade a partir do ano de nascimento.
 * Opcionalmente aceita mês (1–12) e dia (1–31) para precisão exata de aniversário.
 */
export function calculateAge(
	birthYear: number,
	referenceDate: Date = new Date(),
	birthMonth?: number,
	birthDay?: number
): number {
	let age = referenceDate.getFullYear() - birthYear;

	if (birthMonth !== undefined && birthDay !== undefined) {
		const currentMonth = referenceDate.getMonth() + 1;
		const currentDay = referenceDate.getDate();

		const birthdayNotReached =
			currentMonth < birthMonth ||
			(currentMonth === birthMonth && currentDay < birthDay);

		if (birthdayNotReached) {
			age -= 1;
		}
	}

	return Math.max(0, age);
}
