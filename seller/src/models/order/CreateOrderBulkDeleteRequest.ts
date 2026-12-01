import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkDeleteRequest {
  orderIds: Array<string>;
  hardDelete?: boolean;
}

export function CreateOrderBulkDeleteRequestFromJSON(json: any): CreateOrderBulkDeleteRequest {
  return CreateOrderBulkDeleteRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkDeleteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'hardDelete': !exists(json, 'hardDelete') ? undefined : json['hardDelete'],
  };
}

export function CreateOrderBulkDeleteRequestToJSON(value?: CreateOrderBulkDeleteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'hardDelete': value.hardDelete,
  };
}

