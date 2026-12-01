import { exists, mapValues } from '../../runtime.ts';
export interface CreateCustomerBulkDeleteRequest {
  handles: Array<string>;
}

export function CreateCustomerBulkDeleteRequestFromJSON(json: any): CreateCustomerBulkDeleteRequest {
  return CreateCustomerBulkDeleteRequestFromJSONTyped(json, false);
}

export function CreateCustomerBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerBulkDeleteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handles': json['handles'],
  };
}

export function CreateCustomerBulkDeleteRequestToJSON(value?: CreateCustomerBulkDeleteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handles': value.handles,
  };
}

