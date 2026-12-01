import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkHardDeleteResponse {
  message: string;
  deletedCount: number;
}

export function CreateListingBulkHardDeleteResponseFromJSON(json: any): CreateListingBulkHardDeleteResponse {
  return CreateListingBulkHardDeleteResponseFromJSONTyped(json, false);
}

export function CreateListingBulkHardDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkHardDeleteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'message': json['message'],
    'deletedCount': json['deletedCount'],
  };
}

export function CreateListingBulkHardDeleteResponseToJSON(value?: CreateListingBulkHardDeleteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'message': value.message,
    'deletedCount': value.deletedCount,
  };
}

