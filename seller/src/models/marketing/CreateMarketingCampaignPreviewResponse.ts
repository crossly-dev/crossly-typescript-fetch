import { CreateMarketingCampaignPreviewResponseData, CreateMarketingCampaignPreviewResponseDataFromJSON, CreateMarketingCampaignPreviewResponseDataToJSON } from './CreateMarketingCampaignPreviewResponseData.ts';
export interface CreateMarketingCampaignPreviewResponse {
	data: CreateMarketingCampaignPreviewResponseData;
}
export function CreateMarketingCampaignPreviewResponseFromJSON(json: any): CreateMarketingCampaignPreviewResponse {
	return CreateMarketingCampaignPreviewResponseFromJSONTyped(json, false);
}
export function CreateMarketingCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketingCampaignPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketingCampaignPreviewResponseToJSON(value?: CreateMarketingCampaignPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketingCampaignPreviewResponseDataToJSON(value.data),
	};
}
