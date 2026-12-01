export interface ListMarketingCampaignsItemAudience {
	kind: string;
	segmentId?: string;
}
export function ListMarketingCampaignsItemAudienceFromJSON(json: any): ListMarketingCampaignsItemAudience {
	return ListMarketingCampaignsItemAudienceFromJSONTyped(json, false);
}
export function ListMarketingCampaignsItemAudienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItemAudience {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'segmentId': json['segmentId'] ?? undefined,
	};
}
export function ListMarketingCampaignsItemAudienceToJSON(value?: ListMarketingCampaignsItemAudience | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'segmentId': value.segmentId,
	};
}
