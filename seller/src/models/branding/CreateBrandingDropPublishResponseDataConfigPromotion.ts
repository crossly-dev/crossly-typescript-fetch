export interface CreateBrandingDropPublishResponseDataConfigPromotion {
	featuredRequest: boolean;
	countdownPage: boolean;
	notify: { [key: string]: any; };
	adsCampaignId?: string | null;
	shareImageUrl?: string | null;
	pressKitAssetIds?: Array<string> | null;
}
export function CreateBrandingDropPublishResponseDataConfigPromotionFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigPromotion {
	return CreateBrandingDropPublishResponseDataConfigPromotionFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigPromotion {
	if (json == null) return json;
	return {
		'featuredRequest': json['featuredRequest'],
		'countdownPage': json['countdownPage'],
		'notify': json['notify'],
		'adsCampaignId': json['adsCampaignId'] ?? undefined,
		'shareImageUrl': json['shareImageUrl'] ?? undefined,
		'pressKitAssetIds': json['pressKitAssetIds'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigPromotionToJSON(value?: CreateBrandingDropPublishResponseDataConfigPromotion | null): any {
	if (value == null) return value;
	return {
		'featuredRequest': value.featuredRequest,
		'countdownPage': value.countdownPage,
		'notify': value.notify,
		'adsCampaignId': value.adsCampaignId,
		'shareImageUrl': value.shareImageUrl,
		'pressKitAssetIds': value.pressKitAssetIds,
	};
}
