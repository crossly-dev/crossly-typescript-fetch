import { exists, mapValues } from '../../runtime.ts';
export interface GetBulkBatchResponseSkus {
  id: string;
  name: string;
  brand?: string | null;
  imageUrl?: string | null;
}

export function GetBulkBatchResponseSkusFromJSON(json: any): GetBulkBatchResponseSkus {
  return GetBulkBatchResponseSkusFromJSONTyped(json, false);
}

export function GetBulkBatchResponseSkusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBulkBatchResponseSkus {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function GetBulkBatchResponseSkusToJSON(value?: GetBulkBatchResponseSkus | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'brand': value.brand,
    'imageUrl': value.imageUrl,
  };
}

