import { GetMarketMetalSpotHistoryResponseData, GetMarketMetalSpotHistoryResponseDataFromJSON, GetMarketMetalSpotHistoryResponseDataToJSON } from './GetMarketMetalSpotHistoryResponseData.ts';
export interface GetMarketMetalSpotHistoryResponse {
	data: GetMarketMetalSpotHistoryResponseData;
}
export function GetMarketMetalSpotHistoryResponseFromJSON(json: any): GetMarketMetalSpotHistoryResponse {
	return GetMarketMetalSpotHistoryResponseFromJSONTyped(json, false);
}
export function GetMarketMetalSpotHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketMetalSpotHistoryResponse {
	if (json == null) return json;
	return {
		'data': GetMarketMetalSpotHistoryResponseDataFromJSON(json['data']),
	};
}
export function GetMarketMetalSpotHistoryResponseToJSON(value?: GetMarketMetalSpotHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketMetalSpotHistoryResponseDataToJSON(value.data),
	};
}
