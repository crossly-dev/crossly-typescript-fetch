import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldExperienceOrderedEntryResponseData,
  DeleteWorldExperienceOrderedEntryResponseDataFromJSON,
  DeleteWorldExperienceOrderedEntryResponseDataFromJSONTyped,
  DeleteWorldExperienceOrderedEntryResponseDataToJSON,
} from './DeleteWorldExperienceOrderedEntryResponseData.ts';

export interface DeleteWorldExperienceOrderedEntryResponse {
  data: DeleteWorldExperienceOrderedEntryResponseData;
}

export function DeleteWorldExperienceOrderedEntryResponseFromJSON(json: any): DeleteWorldExperienceOrderedEntryResponse {
  return DeleteWorldExperienceOrderedEntryResponseFromJSONTyped(json, false);
}

export function DeleteWorldExperienceOrderedEntryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceOrderedEntryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldExperienceOrderedEntryResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldExperienceOrderedEntryResponseToJSON(value?: DeleteWorldExperienceOrderedEntryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldExperienceOrderedEntryResponseDataToJSON(value.data),
  };
}

