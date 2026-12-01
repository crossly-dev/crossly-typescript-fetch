import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3CrosslistItem {
  marketplace: CreateWeb3CrosslistItemMarketplaceEnum;
  ok: boolean;
  orderHash?: string | null;
  error?: string | null;
}

export enum CreateWeb3CrosslistItemMarketplaceEnum {
  Crossly = 'crossly',
  Opensea = 'opensea'
}

export function CreateWeb3CrosslistItemFromJSON(json: any): CreateWeb3CrosslistItem {
  return CreateWeb3CrosslistItemFromJSONTyped(json, false);
}

export function CreateWeb3CrosslistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'ok': json['ok'],
    'orderHash': !exists(json, 'orderHash') ? undefined : json['orderHash'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateWeb3CrosslistItemToJSON(value?: CreateWeb3CrosslistItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'ok': value.ok,
    'orderHash': value.orderHash,
    'error': value.error,
  };
}

