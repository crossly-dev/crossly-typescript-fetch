import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperiencePlaceVersionNoteResponseData,
  UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSON,
  UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSONTyped,
  UpdateWorldExperiencePlaceVersionNoteResponseDataToJSON,
} from './UpdateWorldExperiencePlaceVersionNoteResponseData.ts';

export interface UpdateWorldExperiencePlaceVersionNoteResponse {
  data: UpdateWorldExperiencePlaceVersionNoteResponseData;
}

export function UpdateWorldExperiencePlaceVersionNoteResponseFromJSON(json: any): UpdateWorldExperiencePlaceVersionNoteResponse {
  return UpdateWorldExperiencePlaceVersionNoteResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlaceVersionNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceVersionNoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperiencePlaceVersionNoteResponseToJSON(value?: UpdateWorldExperiencePlaceVersionNoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperiencePlaceVersionNoteResponseDataToJSON(value.data),
  };
}

