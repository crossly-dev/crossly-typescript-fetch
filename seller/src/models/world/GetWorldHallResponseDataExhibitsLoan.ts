/** Lent by a member from their vault (Wave 8.2, hall-loans): their plaque line. Absent on catalogue picks. */
export interface GetWorldHallResponseDataExhibitsLoan {
	lender: string;
	grade?: string | null;
}
export function GetWorldHallResponseDataExhibitsLoanFromJSON(json: any): GetWorldHallResponseDataExhibitsLoan {
	return GetWorldHallResponseDataExhibitsLoanFromJSONTyped(json, false);
}
export function GetWorldHallResponseDataExhibitsLoanFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponseDataExhibitsLoan {
	if (json == null) return json;
	return {
		'lender': json['lender'],
		'grade': json['grade'] ?? undefined,
	};
}
export function GetWorldHallResponseDataExhibitsLoanToJSON(value?: GetWorldHallResponseDataExhibitsLoan | null): any {
	if (value == null) return value;
	return {
		'lender': value.lender,
		'grade': value.grade,
	};
}
