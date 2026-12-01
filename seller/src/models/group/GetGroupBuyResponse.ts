import { GetGroupBuyResponseData, GetGroupBuyResponseDataFromJSON, GetGroupBuyResponseDataToJSON } from './GetGroupBuyResponseData.ts';
export interface GetGroupBuyResponse {
	data: GetGroupBuyResponseData;
}
export function GetGroupBuyResponseFromJSON(json: any): GetGroupBuyResponse {
	return GetGroupBuyResponseFromJSONTyped(json, false);
}
export function GetGroupBuyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponse {
	if (json == null) return json;
	return {
		'data': GetGroupBuyResponseDataFromJSON(json['data']),
	};
}
export function GetGroupBuyResponseToJSON(value?: GetGroupBuyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetGroupBuyResponseDataToJSON(value.data),
	};
}
