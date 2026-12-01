import { exists } from '../../runtime.ts';
import { GetBuyerListingSubscribeOfferResponseData, GetBuyerListingSubscribeOfferResponseDataFromJSON, GetBuyerListingSubscribeOfferResponseDataToJSON } from './GetBuyerListingSubscribeOfferResponseData.ts';
export interface GetBuyerListingSubscribeOfferResponse {
	data?: GetBuyerListingSubscribeOfferResponseData | null;
}
export function GetBuyerListingSubscribeOfferResponseFromJSON(json: any): GetBuyerListingSubscribeOfferResponse {
	return GetBuyerListingSubscribeOfferResponseFromJSONTyped(json, false);
}
export function GetBuyerListingSubscribeOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingSubscribeOfferResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerListingSubscribeOfferResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerListingSubscribeOfferResponseToJSON(value?: GetBuyerListingSubscribeOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerListingSubscribeOfferResponseDataToJSON(value.data),
	};
}
