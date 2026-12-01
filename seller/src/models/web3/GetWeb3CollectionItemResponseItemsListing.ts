import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionItemResponseItemsListing {
  orderHash: string;
  priceWei: string;
}

export function GetWeb3CollectionItemResponseItemsListingFromJSON(json: any): GetWeb3CollectionItemResponseItemsListing {
  return GetWeb3CollectionItemResponseItemsListingFromJSONTyped(json, false);
}

export function GetWeb3CollectionItemResponseItemsListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionItemResponseItemsListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderHash': json['orderHash'],
    'priceWei': json['priceWei'],
  };
}

export function GetWeb3CollectionItemResponseItemsListingToJSON(value?: GetWeb3CollectionItemResponseItemsListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderHash': value.orderHash,
    'priceWei': value.priceWei,
  };
}

