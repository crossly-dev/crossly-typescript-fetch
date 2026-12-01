export interface CreateCbxCampaignExecuteByCampaignIdResponseData {
	paidCount: number;
	paidBaseUnits: string;
}
export function CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdResponseData {
	return CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSONTyped(json, false);
}
export function CreateCbxCampaignExecuteByCampaignIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdResponseData {
	if (json == null) return json;
	return {
		'paidCount': json['paidCount'],
		'paidBaseUnits': json['paidBaseUnits'],
	};
}
export function CreateCbxCampaignExecuteByCampaignIdResponseDataToJSON(value?: CreateCbxCampaignExecuteByCampaignIdResponseData | null): any {
	if (value == null) return value;
	return {
		'paidCount': value.paidCount,
		'paidBaseUnits': value.paidBaseUnits,
	};
}
