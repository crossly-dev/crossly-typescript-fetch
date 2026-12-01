import { exists } from '../../runtime.ts';
import { GetBuyerSellerLoyaltyResponseData, GetBuyerSellerLoyaltyResponseDataFromJSON, GetBuyerSellerLoyaltyResponseDataToJSON } from './GetBuyerSellerLoyaltyResponseData.ts';
export interface GetBuyerSellerLoyaltyResponse {
	data?: GetBuyerSellerLoyaltyResponseData | null;
}
export function GetBuyerSellerLoyaltyResponseFromJSON(json: any): GetBuyerSellerLoyaltyResponse {
	return GetBuyerSellerLoyaltyResponseFromJSONTyped(json, false);
}
export function GetBuyerSellerLoyaltyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerSellerLoyaltyResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerSellerLoyaltyResponseToJSON(value?: GetBuyerSellerLoyaltyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerSellerLoyaltyResponseDataToJSON(value.data),
	};
}
