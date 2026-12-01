import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketMoversItem {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  units: number;
  markCents: number;
  markQuality: string;
  change24hBps?: number | null;
}

export function ListVaultMarketMoversItemFromJSON(json: any): ListVaultMarketMoversItem {
  return ListVaultMarketMoversItemFromJSONTyped(json, false);
}

export function ListVaultMarketMoversItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketMoversItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'units': json['units'],
    'markCents': json['markCents'],
    'markQuality': json['markQuality'],
    'change24hBps': !exists(json, 'change24hBps') ? undefined : json['change24hBps'],
  };
}

export function ListVaultMarketMoversItemToJSON(value?: ListVaultMarketMoversItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'units': value.units,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'change24hBps': value.change24hBps,
  };
}

