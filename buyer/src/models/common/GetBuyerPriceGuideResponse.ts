import { GetBuyerPriceGuideResponseData, GetBuyerPriceGuideResponseDataFromJSON, GetBuyerPriceGuideResponseDataToJSON } from './GetBuyerPriceGuideResponseData.ts';
export interface GetBuyerPriceGuideResponse {
	data: GetBuyerPriceGuideResponseData;
}
export function GetBuyerPriceGuideResponseFromJSON(json: any): GetBuyerPriceGuideResponse {
	return GetBuyerPriceGuideResponseFromJSONTyped(json, false);
}
export function GetBuyerPriceGuideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPriceGuideResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPriceGuideResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPriceGuideResponseToJSON(value?: GetBuyerPriceGuideResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPriceGuideResponseDataToJSON(value.data),
	};
}
