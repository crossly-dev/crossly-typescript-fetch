import { GetPricingSoldCompResponseData, GetPricingSoldCompResponseDataFromJSON, GetPricingSoldCompResponseDataToJSON } from './GetPricingSoldCompResponseData.ts';
export interface GetPricingSoldCompResponse {
	data: GetPricingSoldCompResponseData;
}
export function GetPricingSoldCompResponseFromJSON(json: any): GetPricingSoldCompResponse {
	return GetPricingSoldCompResponseFromJSONTyped(json, false);
}
export function GetPricingSoldCompResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSoldCompResponse {
	if (json == null) return json;
	return {
		'data': GetPricingSoldCompResponseDataFromJSON(json['data']),
	};
}
export function GetPricingSoldCompResponseToJSON(value?: GetPricingSoldCompResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPricingSoldCompResponseDataToJSON(value.data),
	};
}
