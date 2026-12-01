import { GetMarketplaceAdCampaignResponseData, GetMarketplaceAdCampaignResponseDataFromJSON, GetMarketplaceAdCampaignResponseDataToJSON } from './GetMarketplaceAdCampaignResponseData.ts';
export interface GetMarketplaceAdCampaignResponse {
	data: GetMarketplaceAdCampaignResponseData;
}
export function GetMarketplaceAdCampaignResponseFromJSON(json: any): GetMarketplaceAdCampaignResponse {
	return GetMarketplaceAdCampaignResponseFromJSONTyped(json, false);
}
export function GetMarketplaceAdCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketplaceAdCampaignResponse {
	if (json == null) return json;
	return {
		'data': GetMarketplaceAdCampaignResponseDataFromJSON(json['data']),
	};
}
export function GetMarketplaceAdCampaignResponseToJSON(value?: GetMarketplaceAdCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetMarketplaceAdCampaignResponseDataToJSON(value.data),
	};
}
