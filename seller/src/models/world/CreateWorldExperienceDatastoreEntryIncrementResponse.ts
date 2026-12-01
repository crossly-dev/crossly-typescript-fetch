import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceDatastoreEntryIncrementResponseData,
  CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSON,
  CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSONTyped,
  CreateWorldExperienceDatastoreEntryIncrementResponseDataToJSON,
} from './CreateWorldExperienceDatastoreEntryIncrementResponseData.ts';

export interface CreateWorldExperienceDatastoreEntryIncrementResponse {
  data: CreateWorldExperienceDatastoreEntryIncrementResponseData;
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseFromJSON(json: any): CreateWorldExperienceDatastoreEntryIncrementResponse {
  return CreateWorldExperienceDatastoreEntryIncrementResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDatastoreEntryIncrementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseToJSON(value?: CreateWorldExperienceDatastoreEntryIncrementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceDatastoreEntryIncrementResponseDataToJSON(value.data),
  };
}

