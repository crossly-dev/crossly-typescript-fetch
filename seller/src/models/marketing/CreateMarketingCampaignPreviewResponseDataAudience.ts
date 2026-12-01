/** How many would get it now, and how many on the audience cannot (unsubscribed, no address). */
export interface CreateMarketingCampaignPreviewResponseDataAudience {
	total: number;
	eligible: number;
	skipped: number;
}
export function CreateMarketingCampaignPreviewResponseDataAudienceFromJSON(json: any): CreateMarketingCampaignPreviewResponseDataAudience {
	return CreateMarketingCampaignPreviewResponseDataAudienceFromJSONTyped(json, false);
}
export function CreateMarketingCampaignPreviewResponseDataAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketingCampaignPreviewResponseDataAudience {
	if (json == null) return json;
	return {
		'total': json['total'],
		'eligible': json['eligible'],
		'skipped': json['skipped'],
	};
}
export function CreateMarketingCampaignPreviewResponseDataAudienceToJSON(value?: CreateMarketingCampaignPreviewResponseDataAudience | null): any {
	if (value == null) return value;
	return {
		'total': value.total,
		'eligible': value.eligible,
		'skipped': value.skipped,
	};
}
