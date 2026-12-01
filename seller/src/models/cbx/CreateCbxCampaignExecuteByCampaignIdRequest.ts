export interface CreateCbxCampaignExecuteByCampaignIdRequest {
	/** Makes a retried execution a no-op rather than a second payout. */
	executionKey: string;
}
export function CreateCbxCampaignExecuteByCampaignIdRequestFromJSON(json: any): CreateCbxCampaignExecuteByCampaignIdRequest {
	return CreateCbxCampaignExecuteByCampaignIdRequestFromJSONTyped(json, false);
}
export function CreateCbxCampaignExecuteByCampaignIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignExecuteByCampaignIdRequest {
	if (json == null) return json;
	return {
		'executionKey': json['executionKey'],
	};
}
export function CreateCbxCampaignExecuteByCampaignIdRequestToJSON(value?: CreateCbxCampaignExecuteByCampaignIdRequest | null): any {
	if (value == null) return value;
	return {
		'executionKey': value.executionKey,
	};
}
