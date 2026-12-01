import { ListLookbookCampaignsItem, ListLookbookCampaignsItemFromJSON, ListLookbookCampaignsItemToJSON } from '../lookbook/ListLookbookCampaignsItem.ts';
export interface LookbookCampaignResponse {
	data: ListLookbookCampaignsItem;
}
export function LookbookCampaignResponseFromJSON(json: any): LookbookCampaignResponse {
	return LookbookCampaignResponseFromJSONTyped(json, false);
}
export function LookbookCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LookbookCampaignResponse {
	if (json == null) return json;
	return {
		'data': ListLookbookCampaignsItemFromJSON(json['data']),
	};
}
export function LookbookCampaignResponseToJSON(value?: LookbookCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListLookbookCampaignsItemToJSON(value.data),
	};
}
