import { CreateCbxCampaignExecuteByCampaignIdResponseData, CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON, CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON } from './CreateCbxCampaignExecuteByCampaignIdResponseData.ts';
export interface CreateCbxCampaignExecuteByCampaignIdResponse {
	data: CreateCbxCampaignExecuteByCampaignIdResponseData;
}
export function CreateCbxCampaignExecuteByCampaignIdResponseFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdResponse {
	return CreateCbxCampaignExecuteByCampaignIdResponseFromJSONTyped(json, false);
}
export function CreateCbxCampaignExecuteByCampaignIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxCampaignExecuteByCampaignIdResponseToJSON(value?: CreateCbxCampaignExecuteByCampaignIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON(value.data),
	};
}
