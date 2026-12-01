import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceDatastoreEntryResponseData,
  UpdateWorldExperienceDatastoreEntryResponseDataFromJSON,
  UpdateWorldExperienceDatastoreEntryResponseDataFromJSONTyped,
  UpdateWorldExperienceDatastoreEntryResponseDataToJSON,
} from './UpdateWorldExperienceDatastoreEntryResponseData.ts';

export interface UpdateWorldExperienceDatastoreEntryResponse {
  data: UpdateWorldExperienceDatastoreEntryResponseData;
}

export function UpdateWorldExperienceDatastoreEntryResponseFromJSON(json: any): UpdateWorldExperienceDatastoreEntryResponse {
  return UpdateWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceDatastoreEntryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperienceDatastoreEntryResponseToJSON(value?: UpdateWorldExperienceDatastoreEntryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
  };
}

