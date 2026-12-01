import { GetMarketProductResponseData, GetMarketProductResponseDataFromJSON, GetMarketProductResponseDataToJSON } from './GetMarketProductResponseData.ts';
export interface GetMarketProductResponse {
	data: GetMarketProductResponseData;
}
export function GetMarketProductResponseFromJSON(json: any): GetMarketProductResponse {
	return GetMarketProductResponseFromJSONTyped(json, false);
}
export function GetMarketProductResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponse {
	if (json == null) return json;
	return {
		'data': GetMarketProductResponseDataFromJSON(json['data']),
	};
}
export function GetMarketProductResponseToJSON(value?: GetMarketProductResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketProductResponseDataToJSON(value.data),
	};
}
