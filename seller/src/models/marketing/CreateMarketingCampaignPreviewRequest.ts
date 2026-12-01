export interface CreateMarketingCampaignPreviewRequest {
	edits?: any | null;
}
export function CreateMarketingCampaignPreviewRequestFromJSON(json: any): CreateMarketingCampaignPreviewRequest {
	return CreateMarketingCampaignPreviewRequestFromJSONTyped(json, false);
}
export function CreateMarketingCampaignPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewRequest {
	if (json == null) return json;
	return {
		'edits': json['edits'] ?? undefined,
	};
}
export function CreateMarketingCampaignPreviewRequestToJSON(value?: CreateMarketingCampaignPreviewRequest | null): any {
	if (value == null) return value;
	return {
		'edits': value.edits,
	};
}
