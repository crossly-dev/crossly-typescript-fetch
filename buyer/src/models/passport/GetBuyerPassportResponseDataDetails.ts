export interface GetBuyerPassportResponseDataDetails {
	maker?: string | null;
	year?: string | null;
	materials?: string | null;
	serialLast4?: string | null;
}
export function GetBuyerPassportResponseDataDetailsFromJSON(json: any): GetBuyerPassportResponseDataDetails {
	return GetBuyerPassportResponseDataDetailsFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataDetails {
	if (json == null) return json;
	return {
		'maker': json['maker'] ?? undefined,
		'year': json['year'] ?? undefined,
		'materials': json['materials'] ?? undefined,
		'serialLast4': json['serialLast4'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataDetailsToJSON(value?: GetBuyerPassportResponseDataDetails | null): any {
	if (value == null) return value;
	return {
		'maker': value.maker,
		'year': value.year,
		'materials': value.materials,
		'serialLast4': value.serialLast4,
	};
}
