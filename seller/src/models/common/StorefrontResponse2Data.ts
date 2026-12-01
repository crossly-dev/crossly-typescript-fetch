import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse2DataDraft,
  StorefrontResponse2DataDraftFromJSON,
  StorefrontResponse2DataDraftFromJSONTyped,
  StorefrontResponse2DataDraftToJSON,
} from './StorefrontResponse2DataDraft.ts';
import {
  StorefrontResponse2DataPublished,
  StorefrontResponse2DataPublishedFromJSON,
  StorefrontResponse2DataPublishedFromJSONTyped,
  StorefrontResponse2DataPublishedToJSON,
} from './StorefrontResponse2DataPublished.ts';

export interface StorefrontResponse2Data {
  /**
   * W6: which of the store's two sites this is ('retail' = /site/:slug, 'trade' = /site/:slug/trade).
   */
  audience?: StorefrontResponse2DataAudienceEnum;
  /**
   * The trade site's gating (trade audience only).
   */
  gating?: StorefrontResponse2DataGatingEnum;
  storefrontId: string;
  slug: string;
  storeName: string;
  draft: StorefrontResponse2DataDraft;
  published?: StorefrontResponse2DataPublished | null;
  publishedAt?: string | null;
  draftUpdatedAt?: string | null;
  /**
   * The draft differs from what is live.
   */
  hasUnpublishedChanges: boolean;
  /**
   * Buyers can reach /site/:slug (and the custom domain). Off = the site 404s and the domain shows the profile.
   */
  siteEnabled: boolean;
  customDomain?: string | null;
  customDomainVerified: boolean;
}

export enum StorefrontResponse2DataAudienceEnum {
  Retail = 'retail',
  Trade = 'trade'
}/**
*/
export enum StorefrontResponse2DataGatingEnum {
  Public = 'public',
  ApprovedOnly = 'approved_only',
  PricesPrivate = 'prices_private'
}

export function StorefrontResponse2DataFromJSON(json: any): StorefrontResponse2Data {
  return StorefrontResponse2DataFromJSONTyped(json, false);
}

export function StorefrontResponse2DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
    'gating': !exists(json, 'gating') ? undefined : json['gating'],
    'storefrontId': json['storefrontId'],
    'slug': json['slug'],
    'storeName': json['storeName'],
    'draft': StorefrontResponse2DataDraftFromJSON(json['draft']),
    'published': !exists(json, 'published') ? undefined : StorefrontResponse2DataPublishedFromJSON(json['published']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'draftUpdatedAt': !exists(json, 'draftUpdatedAt') ? undefined : json['draftUpdatedAt'],
    'hasUnpublishedChanges': json['hasUnpublishedChanges'],
    'siteEnabled': json['siteEnabled'],
    'customDomain': !exists(json, 'customDomain') ? undefined : json['customDomain'],
    'customDomainVerified': json['customDomainVerified'],
  };
}

export function StorefrontResponse2DataToJSON(value?: StorefrontResponse2Data | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'audience': value.audience,
    'gating': value.gating,
    'storefrontId': value.storefrontId,
    'slug': value.slug,
    'storeName': value.storeName,
    'draft': StorefrontResponse2DataDraftToJSON(value.draft),
    'published': StorefrontResponse2DataPublishedToJSON(value.published),
    'publishedAt': value.publishedAt,
    'draftUpdatedAt': value.draftUpdatedAt,
    'hasUnpublishedChanges': value.hasUnpublishedChanges,
    'siteEnabled': value.siteEnabled,
    'customDomain': value.customDomain,
    'customDomainVerified': value.customDomainVerified,
  };
}

