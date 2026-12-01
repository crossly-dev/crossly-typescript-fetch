export interface CreateLookbookCampaignPreviewResponseDataAudienceSample {
	email?: string | null;
	handle?: string | null;
	eligible: boolean;
	reason?: string | null;
}
export function CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSON(json: any): CreateLookbookCampaignPreviewResponseDataAudienceSample {
	return CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSONTyped(json, false);
}
export function CreateLookbookCampaignPreviewResponseDataAudienceSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookCampaignPreviewResponseDataAudienceSample {
	if (json == null) return json;
	return {
		'email': json['email'] ?? undefined,
		'handle': json['handle'] ?? undefined,
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateLookbookCampaignPreviewResponseDataAudienceSampleToJSON(value?: CreateLookbookCampaignPreviewResponseDataAudienceSample | null): any {
	if (value == null) return value;
	return {
		'email': value.email,
		'handle': value.handle,
		'eligible': value.eligible,
		'reason': value.reason,
	};
}
