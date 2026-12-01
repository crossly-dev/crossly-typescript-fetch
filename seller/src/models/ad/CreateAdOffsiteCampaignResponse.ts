import { CreateAdOffsiteCampaignResponseData, CreateAdOffsiteCampaignResponseDataFromJSON, CreateAdOffsiteCampaignResponseDataToJSON } from './CreateAdOffsiteCampaignResponseData.ts';
export interface CreateAdOffsiteCampaignResponse {
	data: CreateAdOffsiteCampaignResponseData;
}
export function CreateAdOffsiteCampaignResponseFromJSON(json: any): CreateAdOffsiteCampaignResponse {
	return CreateAdOffsiteCampaignResponseFromJSONTyped(json, false);
}
export function CreateAdOffsiteCampaignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteCampaignResponse {
	if (json == null) return json;
	return {
		'data': CreateAdOffsiteCampaignResponseDataFromJSON(json['data']),
	};
}
export function CreateAdOffsiteCampaignResponseToJSON(value?: CreateAdOffsiteCampaignResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateAdOffsiteCampaignResponseDataToJSON(value.data),
	};
}
