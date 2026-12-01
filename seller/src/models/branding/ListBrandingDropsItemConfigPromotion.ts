import { ListBrandingDropsItemConfigPromotionNotify, ListBrandingDropsItemConfigPromotionNotifyFromJSON, ListBrandingDropsItemConfigPromotionNotifyToJSON } from './ListBrandingDropsItemConfigPromotionNotify.ts';
export interface ListBrandingDropsItemConfigPromotion {
	featuredRequest: boolean;
	countdownPage: boolean;
	notify: ListBrandingDropsItemConfigPromotionNotify;
	adsCampaignId?: string | null;
	shareImageUrl?: string | null;
	pressKitAssetIds?: Array<string> | null;
}
export function ListBrandingDropsItemConfigPromotionFromJSON(json: any): ListBrandingDropsItemConfigPromotion {
	return ListBrandingDropsItemConfigPromotionFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigPromotionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigPromotion {
	if (json == null) return json;
	return {
		'featuredRequest': json['featuredRequest'],
		'countdownPage': json['countdownPage'],
		'notify': ListBrandingDropsItemConfigPromotionNotifyFromJSON(json['notify']),
		'adsCampaignId': json['adsCampaignId'] ?? undefined,
		'shareImageUrl': json['shareImageUrl'] ?? undefined,
		'pressKitAssetIds': json['pressKitAssetIds'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigPromotionToJSON(value?: ListBrandingDropsItemConfigPromotion | null): any {
	if (value == null) return value;
	return {
		'featuredRequest': value.featuredRequest,
		'countdownPage': value.countdownPage,
		'notify': ListBrandingDropsItemConfigPromotionNotifyToJSON(value.notify),
		'adsCampaignId': value.adsCampaignId,
		'shareImageUrl': value.shareImageUrl,
		'pressKitAssetIds': value.pressKitAssetIds,
	};
}
