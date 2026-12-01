import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldGamePackageResponseDataStore {
  itemId: string;
  kind: string;
  name: string;
  priceCents: number;
  cosmeticId: string;
}

export function CreateWorldGamePackageResponseDataStoreFromJSON(json: any): CreateWorldGamePackageResponseDataStore {
  return CreateWorldGamePackageResponseDataStoreFromJSONTyped(json, false);
}

export function CreateWorldGamePackageResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponseDataStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'kind': json['kind'],
    'name': json['name'],
    'priceCents': json['priceCents'],
    'cosmeticId': json['cosmeticId'],
  };
}

export function CreateWorldGamePackageResponseDataStoreToJSON(value?: CreateWorldGamePackageResponseDataStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'kind': value.kind,
    'name': value.name,
    'priceCents': value.priceCents,
    'cosmeticId': value.cosmeticId,
  };
}

