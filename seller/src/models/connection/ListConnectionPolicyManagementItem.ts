import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionPolicyManagementItemNotes,
  ListConnectionPolicyManagementItemNotesFromJSON,
  ListConnectionPolicyManagementItemNotesFromJSONTyped,
  ListConnectionPolicyManagementItemNotesToJSON,
} from './ListConnectionPolicyManagementItemNotes.ts';

export interface ListConnectionPolicyManagementItem {
  connectionId: string;
  platform: ListConnectionPolicyManagementItemPlatformEnum;
  /**
   * The account's name on the marketplace (username / shop), else the platform.
   */
  label: string;
  /**
   * eBay only: EBAY_US, EBAY_GB, … (a NULL column means EBAY_US).
   */
  marketplaceId?: string | null;
  /**
   * Whether Crossly can manage this account's policies at all.
   */
  eligible: boolean;
  /**
   * Why not, when `eligible` is false.
   */
  ineligibleReason?: ListConnectionPolicyManagementItemIneligibleReasonEnum;
  managed: boolean;
  /**
   * Sync notes (adopted Seller Hub edits, skipped destinations), newest last.
   */
  notes: Array<ListConnectionPolicyManagementItemNotes>;
}

export enum ListConnectionPolicyManagementItemPlatformEnum {
  Ebay = 'ebay',
  Etsy = 'etsy',
  Shopify = 'shopify',
  GoogleShopping = 'google_shopping',
  Allegro = 'allegro',
  Trademe = 'trademe'
}/**
*/
export enum ListConnectionPolicyManagementItemIneligibleReasonEnum {
  EbayNonUs = 'ebay_non_us',
  Inactive = 'inactive'
}

export function ListConnectionPolicyManagementItemFromJSON(json: any): ListConnectionPolicyManagementItem {
  return ListConnectionPolicyManagementItemFromJSONTyped(json, false);
}

export function ListConnectionPolicyManagementItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionPolicyManagementItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connectionId': json['connectionId'],
    'platform': json['platform'],
    'label': json['label'],
    'marketplaceId': !exists(json, 'marketplaceId') ? undefined : json['marketplaceId'],
    'eligible': json['eligible'],
    'ineligibleReason': !exists(json, 'ineligibleReason') ? undefined : json['ineligibleReason'],
    'managed': json['managed'],
    'notes': ((json['notes'] as Array<any>).map(ListConnectionPolicyManagementItemNotesFromJSON)),
  };
}

export function ListConnectionPolicyManagementItemToJSON(value?: ListConnectionPolicyManagementItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connectionId': value.connectionId,
    'platform': value.platform,
    'label': value.label,
    'marketplaceId': value.marketplaceId,
    'eligible': value.eligible,
    'ineligibleReason': value.ineligibleReason,
    'managed': value.managed,
    'notes': ((value.notes as Array<any>).map(ListConnectionPolicyManagementItemNotesToJSON)),
  };
}

