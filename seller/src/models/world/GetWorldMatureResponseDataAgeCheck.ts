/** The Stripe Identity age check: none | pending | needs_recheck | verified. */
export interface GetWorldMatureResponseDataAgeCheck {
	status: string;
	idAgeYears?: number | null;
}
export function GetWorldMatureResponseDataAgeCheckFromJSON(json: any): GetWorldMatureResponseDataAgeCheck {
	return GetWorldMatureResponseDataAgeCheckFromJSONTyped(json, false);
}
export function GetWorldMatureResponseDataAgeCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponseDataAgeCheck {
	if (json == null) return json;
	return {
		'status': json['status'],
		'idAgeYears': json['idAgeYears'] ?? undefined,
	};
}
export function GetWorldMatureResponseDataAgeCheckToJSON(value?: GetWorldMatureResponseDataAgeCheck | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'idAgeYears': value.idAgeYears,
	};
}
