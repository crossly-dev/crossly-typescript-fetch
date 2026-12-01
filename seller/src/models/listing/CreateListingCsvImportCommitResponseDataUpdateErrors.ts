import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCsvImportCommitResponseDataUpdateErrors {
  id: string;
  status: CreateListingCsvImportCommitResponseDataUpdateErrorsStatusEnum;
  error?: string | null;
}

export enum CreateListingCsvImportCommitResponseDataUpdateErrorsStatusEnum {
  Error = 'error',
  NotFound = 'not_found'
}

export function CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSON(json: any): CreateListingCsvImportCommitResponseDataUpdateErrors {
  return CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataUpdateErrors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateListingCsvImportCommitResponseDataUpdateErrorsToJSON(value?: CreateListingCsvImportCommitResponseDataUpdateErrors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'error': value.error,
  };
}

