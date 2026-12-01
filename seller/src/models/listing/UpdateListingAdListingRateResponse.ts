import { CreateListingAdCampaignListingItem, CreateListingAdCampaignListingItemFromJSON, CreateListingAdCampaignListingItemToJSON } from './CreateListingAdCampaignListingItem.ts';
export interface UpdateListingAdListingRateResponse {
	data: CreateListingAdCampaignListingItem;
}
export function UpdateListingAdListingRateResponseFromJSON(json: any): UpdateListingAdListingRateResponse {
	return UpdateListingAdListingRateResponseFromJSONTyped(json, false);
}
export function UpdateListingAdListingRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdListingRateResponse {
	if (json == null) return json;
	return {
		'data': CreateListingAdCampaignListingItemFromJSON(json['data']),
	};
}
export function UpdateListingAdListingRateResponseToJSON(value?: UpdateListingAdListingRateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingAdCampaignListingItemToJSON(value.data),
	};
}
