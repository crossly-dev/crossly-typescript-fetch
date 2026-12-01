import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkDeleteResponse {
  deleted: number;
  hardDelete: boolean;
}

export function CreateOrderBulkDeleteResponseFromJSON(json: any): CreateOrderBulkDeleteResponse {
  return CreateOrderBulkDeleteResponseFromJSONTyped(json, false);
}

export function CreateOrderBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkDeleteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'hardDelete': json['hardDelete'],
  };
}

export function CreateOrderBulkDeleteResponseToJSON(value?: CreateOrderBulkDeleteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'hardDelete': value.hardDelete,
  };
}

