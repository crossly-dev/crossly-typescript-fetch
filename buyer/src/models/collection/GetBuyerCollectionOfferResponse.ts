import { GetBuyerCollectionOfferResponseData, GetBuyerCollectionOfferResponseDataFromJSON, GetBuyerCollectionOfferResponseDataToJSON } from './GetBuyerCollectionOfferResponseData.ts';
export interface GetBuyerCollectionOfferResponse {
	data: GetBuyerCollectionOfferResponseData;
}
export function GetBuyerCollectionOfferResponseFromJSON(json: any): GetBuyerCollectionOfferResponse {
	return GetBuyerCollectionOfferResponseFromJSONTyped(json, false);
}
export function GetBuyerCollectionOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCollectionOfferResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCollectionOfferResponseToJSON(value?: GetBuyerCollectionOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCollectionOfferResponseDataToJSON(value.data),
	};
}
