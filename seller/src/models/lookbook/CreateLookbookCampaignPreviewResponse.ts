import { CreateLookbookCampaignPreviewResponseData, CreateLookbookCampaignPreviewResponseDataFromJSON, CreateLookbookCampaignPreviewResponseDataToJSON } from './CreateLookbookCampaignPreviewResponseData.ts';
export interface CreateLookbookCampaignPreviewResponse {
	data: CreateLookbookCampaignPreviewResponseData;
}
export function CreateLookbookCampaignPreviewResponseFromJSON(json: any): CreateLookbookCampaignPreviewResponse {
	return CreateLookbookCampaignPreviewResponseFromJSONTyped(json, false);
}
export function CreateLookbookCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateLookbookCampaignPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateLookbookCampaignPreviewResponseToJSON(value?: CreateLookbookCampaignPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLookbookCampaignPreviewResponseDataToJSON(value.data),
	};
}
