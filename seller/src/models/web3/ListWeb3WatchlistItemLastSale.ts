import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3WatchlistItemLastSale {
  priceWei?: string | null;
  at: string;
}

export function ListWeb3WatchlistItemLastSaleFromJSON(json: any): ListWeb3WatchlistItemLastSale {
  return ListWeb3WatchlistItemLastSaleFromJSONTyped(json, false);
}

export function ListWeb3WatchlistItemLastSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3WatchlistItemLastSale {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'at': json['at'],
  };
}

export function ListWeb3WatchlistItemLastSaleToJSON(value?: ListWeb3WatchlistItemLastSale | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'priceWei': value.priceWei,
    'at': value.at,
  };
}

