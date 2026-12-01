import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkExportRequest {
  orderIds: Array<string>;
}

export function CreateOrderBulkExportRequestFromJSON(json: any): CreateOrderBulkExportRequest {
  return CreateOrderBulkExportRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkExportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
  };
}

export function CreateOrderBulkExportRequestToJSON(value?: CreateOrderBulkExportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
  };
}

