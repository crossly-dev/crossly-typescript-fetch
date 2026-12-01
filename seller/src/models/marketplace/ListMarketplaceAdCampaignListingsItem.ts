import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketplaceAdCampaignListingsItem {
  /**
   * Crossly platform_listings.id.
   */
  platformListingId: string;
  listingId: string;
  title?: string | null;
  thumbnail?: string | null;
  priceCents?: number | null;
  status: ListMarketplaceAdCampaignListingsItemStatusEnum;
  ratePct?: number | null;
  error?: string | null;
  /**
   * The auto-enrol rule that added it; null = by hand.
   */
  enrolledByRuleId?: string | null;
  lastSyncedAt?: string | null;
}

export enum ListMarketplaceAdCampaignListingsItemStatusEnum {
  Live = 'live',
  Paused = 'paused',
  Pending = 'pending',
  Failed = 'failed',
  Ended = 'ended',
  Rejected = 'rejected',
  Removed = 'removed'
}

export function ListMarketplaceAdCampaignListingsItemFromJSON(json: any): ListMarketplaceAdCampaignListingsItem {
  return ListMarketplaceAdCampaignListingsItemFromJSONTyped(json, false);
}

export function ListMarketplaceAdCampaignListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdCampaignListingsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'status': json['status'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'enrolledByRuleId': !exists(json, 'enrolledByRuleId') ? undefined : json['enrolledByRuleId'],
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : json['lastSyncedAt'],
  };
}

export function ListMarketplaceAdCampaignListingsItemToJSON(value?: ListMarketplaceAdCampaignListingsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'listingId': value.listingId,
    'title': value.title,
    'thumbnail': value.thumbnail,
    'priceCents': value.priceCents,
    'status': value.status,
    'ratePct': value.ratePct,
    'error': value.error,
    'enrolledByRuleId': value.enrolledByRuleId,
    'lastSyncedAt': value.lastSyncedAt,
  };
}

