import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceLocalizationImportResponseData,
  CreateWorldExperienceLocalizationImportResponseDataFromJSON,
  CreateWorldExperienceLocalizationImportResponseDataFromJSONTyped,
  CreateWorldExperienceLocalizationImportResponseDataToJSON,
} from './CreateWorldExperienceLocalizationImportResponseData.ts';

export interface CreateWorldExperienceLocalizationImportResponse {
  data: CreateWorldExperienceLocalizationImportResponseData;
}

export function CreateWorldExperienceLocalizationImportResponseFromJSON(json: any): CreateWorldExperienceLocalizationImportResponse {
  return CreateWorldExperienceLocalizationImportResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceLocalizationImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceLocalizationImportResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceLocalizationImportResponseToJSON(value?: CreateWorldExperienceLocalizationImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceLocalizationImportResponseDataToJSON(value.data),
  };
}

