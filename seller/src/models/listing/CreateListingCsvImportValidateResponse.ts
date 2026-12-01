import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingCsvImportValidateResponseData,
  CreateListingCsvImportValidateResponseDataFromJSON,
  CreateListingCsvImportValidateResponseDataFromJSONTyped,
  CreateListingCsvImportValidateResponseDataToJSON,
} from './CreateListingCsvImportValidateResponseData.ts';

export interface CreateListingCsvImportValidateResponse {
  data: CreateListingCsvImportValidateResponseData;
}

export function CreateListingCsvImportValidateResponseFromJSON(json: any): CreateListingCsvImportValidateResponse {
  return CreateListingCsvImportValidateResponseFromJSONTyped(json, false);
}

export function CreateListingCsvImportValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportValidateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingCsvImportValidateResponseDataFromJSON(json['data']),
  };
}

export function CreateListingCsvImportValidateResponseToJSON(value?: CreateListingCsvImportValidateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingCsvImportValidateResponseDataToJSON(value.data),
  };
}

