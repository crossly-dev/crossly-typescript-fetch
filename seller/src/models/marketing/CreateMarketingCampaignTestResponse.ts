import { CreateMarketingCampaignTestResponseData, CreateMarketingCampaignTestResponseDataFromJSON, CreateMarketingCampaignTestResponseDataToJSON } from './CreateMarketingCampaignTestResponseData.ts';
export interface CreateMarketingCampaignTestResponse {
	data: CreateMarketingCampaignTestResponseData;
}
export function CreateMarketingCampaignTestResponseFromJSON(json: any): CreateMarketingCampaignTestResponse {
	return CreateMarketingCampaignTestResponseFromJSONTyped(json, false);
}
export function CreateMarketingCampaignTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignTestResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketingCampaignTestResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketingCampaignTestResponseToJSON(value?: CreateMarketingCampaignTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketingCampaignTestResponseDataToJSON(value.data),
	};
}
