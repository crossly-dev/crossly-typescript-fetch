export interface GetCbxRevenueResponseData {
	accruedBaseUnits: string;
}
export function GetCbxRevenueResponseDataFromJSON(json: any): GetCbxRevenueResponseData {
	return GetCbxRevenueResponseDataFromJSONTyped(json, false);
}
export function GetCbxRevenueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxRevenueResponseData {
	if (json == null) return json;
	return {
		'accruedBaseUnits': json['accruedBaseUnits'],
	};
}
export function GetCbxRevenueResponseDataToJSON(value?: GetCbxRevenueResponseData | null): any {
	if (value == null) return value;
	return {
		'accruedBaseUnits': value.accruedBaseUnits,
	};
}
