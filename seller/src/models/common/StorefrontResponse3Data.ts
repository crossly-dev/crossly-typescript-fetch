import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse3DataDraft,
  StorefrontResponse3DataDraftFromJSON,
  StorefrontResponse3DataDraftFromJSONTyped,
  StorefrontResponse3DataDraftToJSON,
} from './StorefrontResponse3DataDraft.ts';
import {
  StorefrontResponse3DataPublished,
  StorefrontResponse3DataPublishedFromJSON,
  StorefrontResponse3DataPublishedFromJSONTyped,
  StorefrontResponse3DataPublishedToJSON,
} from './StorefrontResponse3DataPublished.ts';

export interface StorefrontResponse3Data {
  /**
   * W6: which of the store's two sites this is ('retail' = /site/:slug, 'trade' = /site/:slug/trade).
   */
  audience?: StorefrontResponse3DataAudienceEnum;
  /**
   * The trade site's gating (trade audience only).
   */
  gating?: StorefrontResponse3DataGatingEnum;
  storefrontId: string;
  slug: string;
  storeName: string;
  draft: StorefrontResponse3DataDraft;
  published?: StorefrontResponse3DataPublished | null;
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

export enum StorefrontResponse3DataAudienceEnum {
  Retail = 'retail',
  Trade = 'trade'
}/**
*/
export enum StorefrontResponse3DataGatingEnum {
  Public = 'public',
  ApprovedOnly = 'approved_only',
  PricesPrivate = 'prices_private'
}

export function StorefrontResponse3DataFromJSON(json: any): StorefrontResponse3Data {
  return StorefrontResponse3DataFromJSONTyped(json, false);
}

export function StorefrontResponse3DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3Data {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
    'gating': !exists(json, 'gating') ? undefined : json['gating'],
    'storefrontId': json['storefrontId'],
    'slug': json['slug'],
    'storeName': json['storeName'],
    'draft': StorefrontResponse3DataDraftFromJSON(json['draft']),
    'published': !exists(json, 'published') ? undefined : StorefrontResponse3DataPublishedFromJSON(json['published']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'draftUpdatedAt': !exists(json, 'draftUpdatedAt') ? undefined : json['draftUpdatedAt'],
    'hasUnpublishedChanges': json['hasUnpublishedChanges'],
    'siteEnabled': json['siteEnabled'],
    'customDomain': !exists(json, 'customDomain') ? undefined : json['customDomain'],
    'customDomainVerified': json['customDomainVerified'],
  };
}

export function StorefrontResponse3DataToJSON(value?: StorefrontResponse3Data | null): any {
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
    'draft': StorefrontResponse3DataDraftToJSON(value.draft),
    'published': StorefrontResponse3DataPublishedToJSON(value.published),
    'publishedAt': value.publishedAt,
    'draftUpdatedAt': value.draftUpdatedAt,
    'hasUnpublishedChanges': value.hasUnpublishedChanges,
    'siteEnabled': value.siteEnabled,
    'customDomain': value.customDomain,
    'customDomainVerified': value.customDomainVerified,
  };
}

