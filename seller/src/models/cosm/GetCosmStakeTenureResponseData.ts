export interface GetCosmStakeTenureResponseData {
	tenureDays: number;
}
export function GetCosmStakeTenureResponseDataFromJSON(json: any): GetCosmStakeTenureResponseData {
	return GetCosmStakeTenureResponseDataFromJSONTyped(json, false);
}
export function GetCosmStakeTenureResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmStakeTenureResponseData {
	if (json == null) return json;
	return {
		'tenureDays': json['tenureDays'],
	};
}
export function GetCosmStakeTenureResponseDataToJSON(value?: GetCosmStakeTenureResponseData | null): any {
	if (value == null) return value;
	return {
		'tenureDays': value.tenureDays,
	};
}
