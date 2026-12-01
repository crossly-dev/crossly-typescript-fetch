import { exists, mapValues } from '../../runtime.ts';
/**
 * Why this one was not copied (a missing listing, the plan limit); absent on success.
 */
export interface CreateListingBulkDuplicateResponseResultsError {
  code: string;
  message: string;
}

export function CreateListingBulkDuplicateResponseResultsErrorFromJSON(json: any): CreateListingBulkDuplicateResponseResultsError {
  return CreateListingBulkDuplicateResponseResultsErrorFromJSONTyped(json, false);
}

export function CreateListingBulkDuplicateResponseResultsErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDuplicateResponseResultsError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': json['message'],
  };
}

export function CreateListingBulkDuplicateResponseResultsErrorToJSON(value?: CreateListingBulkDuplicateResponseResultsError | null): any {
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

