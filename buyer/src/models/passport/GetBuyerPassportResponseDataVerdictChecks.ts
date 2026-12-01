export interface GetBuyerPassportResponseDataVerdictChecks {
	id: string;
	ok?: boolean | null;
}
export function GetBuyerPassportResponseDataVerdictChecksFromJSON(json: any): GetBuyerPassportResponseDataVerdictChecks {
	return GetBuyerPassportResponseDataVerdictChecksFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataVerdictChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataVerdictChecks {
	if (json == null) return json;
	return {
		'id': json['id'],
		'ok': json['ok'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataVerdictChecksToJSON(value?: GetBuyerPassportResponseDataVerdictChecks | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'ok': value.ok,
	};
}
