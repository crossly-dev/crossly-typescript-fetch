import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicScanResponseMatchReferenceCatalog {
  skuId: string;
  variantId?: string | null;
  name: string;
}

export function CreateMagicScanResponseMatchReferenceCatalogFromJSON(json: any): CreateMagicScanResponseMatchReferenceCatalog {
  return CreateMagicScanResponseMatchReferenceCatalogFromJSONTyped(json, false);
}

export function CreateMagicScanResponseMatchReferenceCatalogFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseMatchReferenceCatalog {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'name': json['name'],
  };
}

export function CreateMagicScanResponseMatchReferenceCatalogToJSON(value?: CreateMagicScanResponseMatchReferenceCatalog | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'variantId': value.variantId,
    'name': value.name,
  };
}

