export interface GetCbxCreditResponseData {
	totalLimitCents: number;
	drawnCents: number;
	availableCents: number;
	rateBps: number;
	termDays: number;
	status: string;
}
export function GetCbxCreditResponseDataFromJSON(json: any): GetCbxCreditResponseData {
	return GetCbxCreditResponseDataFromJSONTyped(json, false);
}
export function GetCbxCreditResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxCreditResponseData {
	if (json == null) return json;
	return {
		'totalLimitCents': json['totalLimitCents'],
		'drawnCents': json['drawnCents'],
		'availableCents': json['availableCents'],
		'rateBps': json['rateBps'],
		'termDays': json['termDays'],
		'status': json['status'],
	};
}
export function GetCbxCreditResponseDataToJSON(value?: GetCbxCreditResponseData | null): any {
	if (value == null) return value;
	return {
		'totalLimitCents': value.totalLimitCents,
		'drawnCents': value.drawnCents,
		'availableCents': value.availableCents,
		'rateBps': value.rateBps,
		'termDays': value.termDays,
		'status': value.status,
	};
}
