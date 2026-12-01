export interface CreateWorldConventionFullRequestPromotion {
	/** An Ads campaign promoting the convention (Hub > Ads), when the organiser links one. */
	adsCampaignId?: string | null;
	/** Listed in Branding > Events (buyers find it there). On by default. */
	brandingEvent?: boolean;
	/** Ask Crossly to feature it on the world's What's on board. */
	featuredRequested?: boolean;
}
export function CreateWorldConventionFullRequestPromotionFromJSON(json: any): CreateWorldConventionFullRequestPromotion {
	return CreateWorldConventionFullRequestPromotionFromJSONTyped(json, false);
}
export function CreateWorldConventionFullRequestPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequestPromotion {
	if (json == null) return json;
	return {
		'adsCampaignId': json['adsCampaignId'] ?? undefined,
		'brandingEvent': json['brandingEvent'] ?? undefined,
		'featuredRequested': json['featuredRequested'] ?? undefined,
	};
}
export function CreateWorldConventionFullRequestPromotionToJSON(value?: CreateWorldConventionFullRequestPromotion | null): any {
	if (value == null) return value;
	return {
		'adsCampaignId': value.adsCampaignId,
		'brandingEvent': value.brandingEvent,
		'featuredRequested': value.featuredRequested,
	};
}
