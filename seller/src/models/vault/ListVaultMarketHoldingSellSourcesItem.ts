import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketHoldingSellSourcesItem {
  vaultItemId: string;
  name?: string | null;
  imageUrl?: string | null;
  variantLabel?: string | null;
  condition: string;
  gradeKey?: string | null;
  status: string;
  situation: string;
  valueCents?: number | null;
  valueSource: string;
  inventoryItemId?: string | null;
  /**
   * The Crossly listing a show or a drop sells (the item's oldest live one), or null.
   */
  platformListingId?: string | null;
  /**
   * Its master listing (a drop picks master listing ids).
   */
  listingId?: string | null;
  listingTitle?: string | null;
  priceCents?: number | null;
  /**
   * Why it cannot go on the block yet, null when it can.
   */
  blocked?: ListVaultMarketHoldingSellSourcesItemBlockedEnum;
  blockedReason?: string | null;
}

export enum ListVaultMarketHoldingSellSourcesItemBlockedEnum {
  NotSentIn = 'not_sent_in',
  NotOnShelf = 'not_on_shelf',
  NoCrosslyListing = 'no_crossly_listing'
}

export function ListVaultMarketHoldingSellSourcesItemFromJSON(json: any): ListVaultMarketHoldingSellSourcesItem {
  return ListVaultMarketHoldingSellSourcesItemFromJSONTyped(json, false);
}

export function ListVaultMarketHoldingSellSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHoldingSellSourcesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'variantLabel': !exists(json, 'variantLabel') ? undefined : json['variantLabel'],
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'status': json['status'],
    'situation': json['situation'],
    'valueCents': !exists(json, 'valueCents') ? undefined : json['valueCents'],
    'valueSource': json['valueSource'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'listingTitle': !exists(json, 'listingTitle') ? undefined : json['listingTitle'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'blocked': !exists(json, 'blocked') ? undefined : json['blocked'],
    'blockedReason': !exists(json, 'blockedReason') ? undefined : json['blockedReason'],
  };
}

export function ListVaultMarketHoldingSellSourcesItemToJSON(value?: ListVaultMarketHoldingSellSourcesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'variantLabel': value.variantLabel,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'status': value.status,
    'situation': value.situation,
    'valueCents': value.valueCents,
    'valueSource': value.valueSource,
    'inventoryItemId': value.inventoryItemId,
    'platformListingId': value.platformListingId,
    'listingId': value.listingId,
    'listingTitle': value.listingTitle,
    'priceCents': value.priceCents,
    'blocked': value.blocked,
    'blockedReason': value.blockedReason,
  };
}

