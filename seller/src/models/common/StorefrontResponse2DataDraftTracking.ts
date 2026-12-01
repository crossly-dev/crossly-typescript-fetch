import { exists, mapValues } from '../../runtime.ts';
/**
 * The seller's pixels and the cookie banner (./tracking.ts). Versioned with the design: Publish makes it live.
 */
export interface StorefrontResponse2DataDraftTracking {
  /**
   * Google Analytics 4 measurement ID, `G-XXXXXXX`.
   */
  ga4Id?: string | null;
  /**
   * Meta (Facebook) pixel ID, digits.
   */
  metaPixelId?: string | null;
  /**
   * TikTok pixel ID, upper-case letters and digits.
   */
  tiktokPixelId?: string | null;
  /**
   * Pinterest tag ID, digits.
   */
  pinterestTagId?: string | null;
  /**
   * Google Ads tag, `AW-123456789`.
   */
  googleAdsId?: string | null;
  /**
   * Google Ads purchase conversion label (the part after the slash in `AW-…/label`).
   */
  googleAdsConversionLabel?: string | null;
  consentMode: StorefrontResponse2DataDraftTrackingConsentModeEnum;
  /**
   * The cookie banner's words.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ga4Id': !exists(json, 'ga4Id') ? undefined : json['ga4Id'],
    'metaPixelId': !exists(json, 'metaPixelId') ? undefined : json['metaPixelId'],
    'tiktokPixelId': !exists(json, 'tiktokPixelId') ? undefined : json['tiktokPixelId'],
    'pinterestTagId': !exists(json, 'pinterestTagId') ? undefined : json['pinterestTagId'],
    'googleAdsId': !exists(json, 'googleAdsId') ? undefined : json['googleAdsId'],
    'googleAdsConversionLabel': !exists(json, 'googleAdsConversionLabel') ? undefined : json['googleAdsConversionLabel'],
    'consentMode': json['consentMode'],
    'consentCopy': json['consentCopy'],
  };
}

export function StorefrontResponse2DataDraftTrackingToJSON(value?: StorefrontResponse2DataDraftTracking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

