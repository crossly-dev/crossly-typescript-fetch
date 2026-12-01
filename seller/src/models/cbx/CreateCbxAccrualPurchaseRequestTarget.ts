import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAccrualPurchaseRequestTarget {
  category?: string;
  sku?: string;
  collection?: string;
}

export function CreateCbxAccrualPurchaseRequestTargetFromJSON(json: any): CreateCbxAccrualPurchaseRequestTarget {
  return CreateCbxAccrualPurchaseRequestTargetFromJSONTyped(json, false);
}

export function CreateCbxAccrualPurchaseRequestTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAccrualPurchaseRequestTarget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': !exists(json, 'category') ? undefined : json['category'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'collection': !exists(json, 'collection') ? undefined : json['collection'],
  };
}

export function CreateCbxAccrualPurchaseRequestTargetToJSON(value?: CreateCbxAccrualPurchaseRequestTarget | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'sku': value.sku,
    'collection': value.collection,
  };
}

