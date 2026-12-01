import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceDatastoreEntryResponseData,
  GetWorldExperienceDatastoreEntryResponseDataFromJSON,
  GetWorldExperienceDatastoreEntryResponseDataFromJSONTyped,
  GetWorldExperienceDatastoreEntryResponseDataToJSON,
} from './GetWorldExperienceDatastoreEntryResponseData.ts';

export interface GetWorldExperienceDatastoreEntryResponse {
  data: GetWorldExperienceDatastoreEntryResponseData;
}

export function GetWorldExperienceDatastoreEntryResponseFromJSON(json: any): GetWorldExperienceDatastoreEntryResponse {
  return GetWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDatastoreEntryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceDatastoreEntryResponseToJSON(value?: GetWorldExperienceDatastoreEntryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
  };
}

