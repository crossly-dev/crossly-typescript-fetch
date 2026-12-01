import { ListMarketingCampaignsItem, ListMarketingCampaignsItemFromJSON, ListMarketingCampaignsItemToJSON } from '../marketing/ListMarketingCampaignsItem.ts';
export interface MarketingCampaignResponse {
	data: ListMarketingCampaignsItem;
}
export function MarketingCampaignResponseFromJSON(json: any): MarketingCampaignResponse {
	return MarketingCampaignResponseFromJSONTyped(json, false);
}
export function MarketingCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketingCampaignResponse {
	if (json == null) return json;
	return {
		'data': ListMarketingCampaignsItemFromJSON(json['data']),
	};
}
export function MarketingCampaignResponseToJSON(value?: MarketingCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListMarketingCampaignsItemToJSON(value.data),
	};
}
