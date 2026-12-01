import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldExperienceDatastoreEntryResponseData,
  DeleteWorldExperienceDatastoreEntryResponseDataFromJSON,
  DeleteWorldExperienceDatastoreEntryResponseDataFromJSONTyped,
  DeleteWorldExperienceDatastoreEntryResponseDataToJSON,
} from './DeleteWorldExperienceDatastoreEntryResponseData.ts';

export interface DeleteWorldExperienceDatastoreEntryResponse {
  data: DeleteWorldExperienceDatastoreEntryResponseData;
}

export function DeleteWorldExperienceDatastoreEntryResponseFromJSON(json: any): DeleteWorldExperienceDatastoreEntryResponse {
  return DeleteWorldExperienceDatastoreEntryResponseFromJSONTyped(json, false);
}

export function DeleteWorldExperienceDatastoreEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceDatastoreEntryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldExperienceDatastoreEntryResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldExperienceDatastoreEntryResponseToJSON(value?: DeleteWorldExperienceDatastoreEntryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldExperienceDatastoreEntryResponseDataToJSON(value.data),
  };
}

