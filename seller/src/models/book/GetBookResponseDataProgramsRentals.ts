export interface GetBookResponseDataProgramsRentals {
	bookings: number;
	incomeCents: number;
	feesCents: number;
	postageCents: number;
	damageRecoveredCents: number;
	depositsForfeitedCents: number;
	depositsHeldCents: number;
}
export function GetBookResponseDataProgramsRentalsFromJSON(json: any): GetBookResponseDataProgramsRentals {
	return GetBookResponseDataProgramsRentalsFromJSONTyped(json, false);
}
export function GetBookResponseDataProgramsRentalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataProgramsRentals {
	if (json == null) return json;
	return {
		'bookings': json['bookings'],
		'incomeCents': json['incomeCents'],
		'feesCents': json['feesCents'],
		'postageCents': json['postageCents'],
		'damageRecoveredCents': json['damageRecoveredCents'],
		'depositsForfeitedCents': json['depositsForfeitedCents'],
		'depositsHeldCents': json['depositsHeldCents'],
	};
}
export function GetBookResponseDataProgramsRentalsToJSON(value?: GetBookResponseDataProgramsRentals | null): any {
	if (value == null) return value;
	return {
		'bookings': value.bookings,
		'incomeCents': value.incomeCents,
		'feesCents': value.feesCents,
		'postageCents': value.postageCents,
		'damageRecoveredCents': value.damageRecoveredCents,
		'depositsForfeitedCents': value.depositsForfeitedCents,
		'depositsHeldCents': value.depositsHeldCents,
	};
}
