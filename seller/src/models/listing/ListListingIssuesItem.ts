import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingIssuesItemFix,
  ListListingIssuesItemFixFromJSON,
  ListListingIssuesItemFixFromJSONTyped,
  ListListingIssuesItemFixToJSON,
} from './ListListingIssuesItemFix.ts';

export interface ListListingIssuesItem {
  key: string;
  type: ListListingIssuesItemTypeEnum;
  severity: ListListingIssuesItemSeverityEnum;
  listingId: string;
  listingTitle?: string | null;
  listingImage?: string | null;
  /**
   * The marketplace the issue is about (null: the listing itself, e.g. missing_sku).
   */
  platform?: string | null;
  accountSlot?: number | null;
  /**
   * platform_listings.id (null for listing-level issues and publish_failed).
   */
  platformListingDbId?: string | null;
  platformListingUrl?: string | null;
  /**
   * What is wrong, in the seller's words. Never a raw error.
   */
  reason: string;
  fix: ListListingIssuesItemFix;
  /**
   * qty_mismatch: what the marketplace shows and what it should.
   */
  listedQuantity?: number | null;
  expectedQuantity?: number | null;
  /**
   * price_drift: what the marketplace shows and what the rules expect (the suggested price), in `currency`.
   */
  listedPrice?: number | null;
  suggestedPrice?: number | null;
  currency?: string | null;
  /**
   * When the condition started or was last seen, when known (ISO).
   */
  since?: string | null;
}

export enum ListListingIssuesItemTypeEnum {
  SoldButLive = 'sold_but_live',
  PartiallyDelisted = 'partially_delisted',
  QtyMismatch = 'qty_mismatch',
  PriceDrift = 'price_drift',
  MissingSku = 'missing_sku',
  PublishFailed = 'publish_failed',
  StaleSync = 'stale_sync',
  UnlinkedLive = 'unlinked_live'
}/**
*/
export enum ListListingIssuesItemSeverityEnum {
  Info = 'info',
  Warning = 'warning',
  Danger = 'danger'
}

export function ListListingIssuesItemFromJSON(json: any): ListListingIssuesItem {
  return ListListingIssuesItemFromJSONTyped(json, false);
}

export function ListListingIssuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingIssuesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'type': json['type'],
    'severity': json['severity'],
    'listingId': json['listingId'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'listingImage': !exists(json, 'listingImage') ? undefined : json['listingImage'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
    'platformListingDbId': !exists(json, 'platformListingDbId') ? undefined : json['platformListingDbId'],
    'platformListingUrl': !exists(json, 'platformListingUrl') ? undefined : json['platformListingUrl'],
    'reason': json['reason'],
    'fix': ListListingIssuesItemFixFromJSON(json['fix']),
    'listedQuantity': !exists(json, 'listedQuantity') ? undefined : json['listedQuantity'],
    'expectedQuantity': !exists(json, 'expectedQuantity') ? undefined : json['expectedQuantity'],
    'listedPrice': !exists(json, 'listedPrice') ? undefined : json['listedPrice'],
    'suggestedPrice': !exists(json, 'suggestedPrice') ? undefined : json['suggestedPrice'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'since': !exists(json, 'since') ? undefined : json['since'],
  };
}

export function ListListingIssuesItemToJSON(value?: ListListingIssuesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'type': value.type,
    'severity': value.severity,
    'listingId': value.listingId,
    'listingTitle': value.listingTitle,
    'listingImage': value.listingImage,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'platformListingDbId': value.platformListingDbId,
    'platformListingUrl': value.platformListingUrl,
    'reason': value.reason,
    'fix': ListListingIssuesItemFixToJSON(value.fix),
    'listedQuantity': value.listedQuantity,
    'expectedQuantity': value.expectedQuantity,
    'listedPrice': value.listedPrice,
    'suggestedPrice': value.suggestedPrice,
    'currency': value.currency,
    'since': value.since,
  };
}

