import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceBoardResponseDataVaultMovers {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  units: number;
  markCents: number;
  change24hBps?: number | null;
}

export function GetWorldPlaceBoardResponseDataVaultMoversFromJSON(json: any): GetWorldPlaceBoardResponseDataVaultMovers {
  return GetWorldPlaceBoardResponseDataVaultMoversFromJSONTyped(json, false);
}

export function GetWorldPlaceBoardResponseDataVaultMoversFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataVaultMovers {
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
    'change24hBps': !exists(json, 'change24hBps') ? undefined : json['change24hBps'],
  };
}

export function GetWorldPlaceBoardResponseDataVaultMoversToJSON(value?: GetWorldPlaceBoardResponseDataVaultMovers | null): any {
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
    'change24hBps': value.change24hBps,
  };
}

