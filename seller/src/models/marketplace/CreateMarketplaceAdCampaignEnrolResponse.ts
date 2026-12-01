import { CreateMarketplaceAdCampaignEnrolResponseData, CreateMarketplaceAdCampaignEnrolResponseDataFromJSON, CreateMarketplaceAdCampaignEnrolResponseDataToJSON } from './CreateMarketplaceAdCampaignEnrolResponseData.ts';
export interface CreateMarketplaceAdCampaignEnrolResponse {
	data: CreateMarketplaceAdCampaignEnrolResponseData;
}
export function CreateMarketplaceAdCampaignEnrolResponseFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponse {
	return CreateMarketplaceAdCampaignEnrolResponseFromJSONTyped(json, false);
}
export function CreateMarketplaceAdCampaignEnrolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketplaceAdCampaignEnrolResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketplaceAdCampaignEnrolResponseToJSON(value?: CreateMarketplaceAdCampaignEnrolResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketplaceAdCampaignEnrolResponseDataToJSON(value.data),
	};
}
