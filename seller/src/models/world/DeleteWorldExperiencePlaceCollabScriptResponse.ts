import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldExperiencePlaceCollabScriptResponseData,
  DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON,
  DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSONTyped,
  DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON,
} from './DeleteWorldExperiencePlaceCollabScriptResponseData.ts';

export interface DeleteWorldExperiencePlaceCollabScriptResponse {
  data: DeleteWorldExperiencePlaceCollabScriptResponseData;
}

export function DeleteWorldExperiencePlaceCollabScriptResponseFromJSON(json: any): DeleteWorldExperiencePlaceCollabScriptResponse {
  return DeleteWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json, false);
}

export function DeleteWorldExperiencePlaceCollabScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperiencePlaceCollabScriptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldExperiencePlaceCollabScriptResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldExperiencePlaceCollabScriptResponseToJSON(value?: DeleteWorldExperiencePlaceCollabScriptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldExperiencePlaceCollabScriptResponseDataToJSON(value.data),
  };
}

