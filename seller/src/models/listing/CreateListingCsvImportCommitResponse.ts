import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingCsvImportCommitResponseData,
  CreateListingCsvImportCommitResponseDataFromJSON,
  CreateListingCsvImportCommitResponseDataFromJSONTyped,
  CreateListingCsvImportCommitResponseDataToJSON,
} from './CreateListingCsvImportCommitResponseData.ts';

export interface CreateListingCsvImportCommitResponse {
  data: CreateListingCsvImportCommitResponseData;
}

export function CreateListingCsvImportCommitResponseFromJSON(json: any): CreateListingCsvImportCommitResponse {
  return CreateListingCsvImportCommitResponseFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingCsvImportCommitResponseDataFromJSON(json['data']),
  };
}

export function CreateListingCsvImportCommitResponseToJSON(value?: CreateListingCsvImportCommitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingCsvImportCommitResponseDataToJSON(value.data),
  };
}

