import { GetMarketProductRelatedResponseData, GetMarketProductRelatedResponseDataFromJSON, GetMarketProductRelatedResponseDataToJSON } from './GetMarketProductRelatedResponseData.ts';
export interface GetMarketProductRelatedResponse {
	data: GetMarketProductRelatedResponseData;
}
export function GetMarketProductRelatedResponseFromJSON(json: any): GetMarketProductRelatedResponse {
	return GetMarketProductRelatedResponseFromJSONTyped(json, false);
}
export function GetMarketProductRelatedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponse {
	if (json == null) return json;
	return {
		'data': GetMarketProductRelatedResponseDataFromJSON(json['data']),
	};
}
export function GetMarketProductRelatedResponseToJSON(value?: GetMarketProductRelatedResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketProductRelatedResponseDataToJSON(value.data),
	};
}
