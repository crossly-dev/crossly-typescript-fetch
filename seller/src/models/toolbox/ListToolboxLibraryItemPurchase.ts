import { exists, mapValues } from '../../runtime.ts';
export interface ListToolboxLibraryItemPurchase {
  id: string;
  paidAt?: string | null;
}

export function ListToolboxLibraryItemPurchaseFromJSON(json: any): ListToolboxLibraryItemPurchase {
  return ListToolboxLibraryItemPurchaseFromJSONTyped(json, false);
}

export function ListToolboxLibraryItemPurchaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxLibraryItemPurchase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function ListToolboxLibraryItemPurchaseToJSON(value?: ListToolboxLibraryItemPurchase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'paidAt': value.paidAt,
  };
}

