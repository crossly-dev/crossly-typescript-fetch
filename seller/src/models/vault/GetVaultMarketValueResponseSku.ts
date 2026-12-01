import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketValueResponseSku {
  id: string;
  name: string;
  imageUrl?: string | null;
}

export function GetVaultMarketValueResponseSkuFromJSON(json: any): GetVaultMarketValueResponseSku {
  return GetVaultMarketValueResponseSkuFromJSONTyped(json, false);
}

export function GetVaultMarketValueResponseSkuFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseSku {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetVaultMarketValueResponseSkuToJSON(value?: GetVaultMarketValueResponseSku | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'imageUrl': value.imageUrl,
  };
}

