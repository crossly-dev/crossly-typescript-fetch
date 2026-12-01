/** The seller's pixels and the cookie banner (./tracking.ts). Versioned with the design: Publish makes it live. */
export interface StorefrontResponse2DataDraftTracking {
	/** Google Analytics 4 measurement ID, `G-XXXXXXX`. */
	ga4Id?: string | null;
	/** Meta (Facebook) pixel ID, digits. */
	metaPixelId?: string | null;
	/** TikTok pixel ID, upper-case letters and digits. */
	tiktokPixelId?: string | null;
	/** Pinterest tag ID, digits. */
	pinterestTagId?: string | null;
	/** Google Ads tag, `AW-123456789`. */
	googleAdsId?: string | null;
	/** Google Ads purchase conversion label (the part after the slash in `AW-…/label`). */
	googleAdsConversionLabel?: string | null;
	consentMode: StorefrontResponse2DataDraftTrackingConsentModeEnum;
	/** The cookie banner's words. */
	consentCopy: { [key: string]: any; };
}
export enum StorefrontResponse2DataDraftTrackingConsentModeEnum {
	Off = 'off',
	Banner = 'banner'
}
export function StorefrontResponse2DataDraftTrackingFromJSON(json: any): StorefrontResponse2DataDraftTracking {
	return StorefrontResponse2DataDraftTrackingFromJSONTyped(json, false);
}
export function StorefrontResponse2DataDraftTrackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2DataDraftTracking {
	if (json == null) return json;
	return {
		'ga4Id': json['ga4Id'] ?? undefined,
		'metaPixelId': json['metaPixelId'] ?? undefined,
		'tiktokPixelId': json['tiktokPixelId'] ?? undefined,
		'pinterestTagId': json['pinterestTagId'] ?? undefined,
		'googleAdsId': json['googleAdsId'] ?? undefined,
		'googleAdsConversionLabel': json['googleAdsConversionLabel'] ?? undefined,
		'consentMode': json['consentMode'],
		'consentCopy': json['consentCopy'],
	};
}
export function StorefrontResponse2DataDraftTrackingToJSON(value?: StorefrontResponse2DataDraftTracking | null): any {
	if (value == null) return value;
	return {
		'ga4Id': value.ga4Id,
		'metaPixelId': value.metaPixelId,
		'tiktokPixelId': value.tiktokPixelId,
		'pinterestTagId': value.pinterestTagId,
		'googleAdsId': value.googleAdsId,
		'googleAdsConversionLabel': value.googleAdsConversionLabel,
		'consentMode': value.consentMode,
		'consentCopy': value.consentCopy,
	};
}
