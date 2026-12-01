import { CreateCbxCampaignResponseData, CreateCbxCampaignResponseDataFromJSON, CreateCbxCampaignResponseDataToJSON } from './CreateCbxCampaignResponseData.ts';
export interface CreateCbxCampaignResponse {
	data: CreateCbxCampaignResponseData;
}
export function CreateCbxCampaignResponseFromJSON(json: any): CreateCbxCampaignResponse {
	return CreateCbxCampaignResponseFromJSONTyped(json, false);
}
export function CreateCbxCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCampaignResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCampaignResponseToJSON(value?: CreateCbxCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCampaignResponseDataToJSON(value.data),
	};
}
