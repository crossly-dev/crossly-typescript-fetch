import { exists, mapValues } from '../../runtime.ts';
export interface CreateSaleBulkDeleteRequest {
  ids: Array<string>;
}

export function CreateSaleBulkDeleteRequestFromJSON(json: any): CreateSaleBulkDeleteRequest {
  return CreateSaleBulkDeleteRequestFromJSONTyped(json, false);
}

export function CreateSaleBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSaleBulkDeleteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ids': json['ids'],
  };
}

export function CreateSaleBulkDeleteRequestToJSON(value?: CreateSaleBulkDeleteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ids': value.ids,
  };
}

