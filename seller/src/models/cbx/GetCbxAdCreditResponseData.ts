export interface GetCbxAdCreditResponseData {
	balanceCents: number;
	poolShareBps: number;
}
export function GetCbxAdCreditResponseDataFromJSON(json: any): GetCbxAdCreditResponseData {
	return GetCbxAdCreditResponseDataFromJSONTyped(json, false);
}
export function GetCbxAdCreditResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxAdCreditResponseData {
	if (json == null) return json;
	return {
		'balanceCents': json['balanceCents'],
		'poolShareBps': json['poolShareBps'],
	};
}
export function GetCbxAdCreditResponseDataToJSON(value?: GetCbxAdCreditResponseData | null): any {
	if (value == null) return value;
	return {
		'balanceCents': value.balanceCents,
		'poolShareBps': value.poolShareBps,
	};
}
