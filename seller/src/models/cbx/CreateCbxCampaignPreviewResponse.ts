import { CreateCbxCampaignPreviewResponseData, CreateCbxCampaignPreviewResponseDataFromJSON, CreateCbxCampaignPreviewResponseDataToJSON } from './CreateCbxCampaignPreviewResponseData.ts';
export interface CreateCbxCampaignPreviewResponse {
	data: CreateCbxCampaignPreviewResponseData;
}
export function CreateCbxCampaignPreviewResponseFromJSON(json: any): CreateCbxCampaignPreviewResponse {
	return CreateCbxCampaignPreviewResponseFromJSONTyped(json, false);
}
export function CreateCbxCampaignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCampaignPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCampaignPreviewResponseToJSON(value?: CreateCbxCampaignPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCampaignPreviewResponseDataToJSON(value.data),
	};
}
