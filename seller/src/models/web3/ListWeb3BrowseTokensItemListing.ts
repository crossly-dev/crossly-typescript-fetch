import { exists, mapValues } from '../../runtime.ts';
/**
 * Set when it is for sale here.
 */
export interface ListWeb3BrowseTokensItemListing {
  orderHash: string;
  priceWei: string;
  marketplace: string;
}

export function ListWeb3BrowseTokensItemListingFromJSON(json: any): ListWeb3BrowseTokensItemListing {
  return ListWeb3BrowseTokensItemListingFromJSONTyped(json, false);
}

export function ListWeb3BrowseTokensItemListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseTokensItemListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'priceWei': json['priceWei'],
    'marketplace': json['marketplace'],
  };
}

export function ListWeb3BrowseTokensItemListingToJSON(value?: ListWeb3BrowseTokensItemListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'priceWei': value.priceWei,
    'marketplace': value.marketplace,
  };
}

