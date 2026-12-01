import { ListListingAdCampaignsItem, ListListingAdCampaignsItemFromJSON, ListListingAdCampaignsItemToJSON } from './ListListingAdCampaignsItem.ts';
export interface CreateListingAdCampaignResponse {
	data: ListListingAdCampaignsItem;
}
export function CreateListingAdCampaignResponseFromJSON(json: any): CreateListingAdCampaignResponse {
	return CreateListingAdCampaignResponseFromJSONTyped(json, false);
}
export function CreateListingAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingAdCampaignResponse {
	if (json == null) return json;
	return {
		'data': ListListingAdCampaignsItemFromJSON(json['data']),
	};
}
export function CreateListingAdCampaignResponseToJSON(value?: CreateListingAdCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListListingAdCampaignsItemToJSON(value.data),
	};
}
