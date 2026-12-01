import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkCrosspostResponseRefusedError {
  code: string;
  message: string;
}

export function CreateListingBulkCrosspostResponseRefusedErrorFromJSON(json: any): CreateListingBulkCrosspostResponseRefusedError {
  return CreateListingBulkCrosspostResponseRefusedErrorFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostResponseRefusedErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostResponseRefusedError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': json['message'],
  };
}

export function CreateListingBulkCrosspostResponseRefusedErrorToJSON(value?: CreateListingBulkCrosspostResponseRefusedError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'message': value.message,
  };
}

