import { GetMarketVariantBookResponseData, GetMarketVariantBookResponseDataFromJSON, GetMarketVariantBookResponseDataToJSON } from './GetMarketVariantBookResponseData.ts';
export interface GetMarketVariantBookResponse {
	data: GetMarketVariantBookResponseData;
}
export function GetMarketVariantBookResponseFromJSON(json: any): GetMarketVariantBookResponse {
	return GetMarketVariantBookResponseFromJSONTyped(json, false);
}
export function GetMarketVariantBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketVariantBookResponse {
	if (json == null) return json;
	return {
		'data': GetMarketVariantBookResponseDataFromJSON(json['data']),
	};
}
export function GetMarketVariantBookResponseToJSON(value?: GetMarketVariantBookResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketVariantBookResponseDataToJSON(value.data),
	};
}
