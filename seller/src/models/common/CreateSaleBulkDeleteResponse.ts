import { exists, mapValues } from '../../runtime.ts';
export interface CreateSaleBulkDeleteResponse {
  deleted: number;
}

export function CreateSaleBulkDeleteResponseFromJSON(json: any): CreateSaleBulkDeleteResponse {
  return CreateSaleBulkDeleteResponseFromJSONTyped(json, false);
}

export function CreateSaleBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSaleBulkDeleteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
  };
}

export function CreateSaleBulkDeleteResponseToJSON(value?: CreateSaleBulkDeleteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
  };
}

