import { exists, mapValues } from '../../runtime.ts';
export interface CreateCustomerBulkDeleteResponse {
  ok: boolean;
  deleted: number;
}

export function CreateCustomerBulkDeleteResponseFromJSON(json: any): CreateCustomerBulkDeleteResponse {
  return CreateCustomerBulkDeleteResponseFromJSONTyped(json, false);
}

export function CreateCustomerBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerBulkDeleteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'deleted': json['deleted'],
  };
}

export function CreateCustomerBulkDeleteResponseToJSON(value?: CreateCustomerBulkDeleteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'deleted': value.deleted,
  };
}

