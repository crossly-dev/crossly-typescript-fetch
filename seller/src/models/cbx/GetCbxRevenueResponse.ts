import { GetCbxRevenueResponseData, GetCbxRevenueResponseDataFromJSON, GetCbxRevenueResponseDataToJSON } from './GetCbxRevenueResponseData.ts';
export interface GetCbxRevenueResponse {
	data: GetCbxRevenueResponseData;
}
export function GetCbxRevenueResponseFromJSON(json: any): GetCbxRevenueResponse {
	return GetCbxRevenueResponseFromJSONTyped(json, false);
}
export function GetCbxRevenueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxRevenueResponse {
	if (json == null) return json;
	return {
		'data': GetCbxRevenueResponseDataFromJSON(json['data']),
	};
}
export function GetCbxRevenueResponseToJSON(value?: GetCbxRevenueResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxRevenueResponseDataToJSON(value.data),
	};
}
