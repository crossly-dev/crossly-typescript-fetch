import { GetBuyerGiftFinderOptionResponseData, GetBuyerGiftFinderOptionResponseDataFromJSON, GetBuyerGiftFinderOptionResponseDataToJSON } from './GetBuyerGiftFinderOptionResponseData.ts';
export interface GetBuyerGiftFinderOptionResponse {
	data: GetBuyerGiftFinderOptionResponseData;
}
export function GetBuyerGiftFinderOptionResponseFromJSON(json: any): GetBuyerGiftFinderOptionResponse {
	return GetBuyerGiftFinderOptionResponseFromJSONTyped(json, false);
}
export function GetBuyerGiftFinderOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerGiftFinderOptionResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerGiftFinderOptionResponseToJSON(value?: GetBuyerGiftFinderOptionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerGiftFinderOptionResponseDataToJSON(value.data),
	};
}
