import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperiencePlaceStudioScriptResponseData,
  UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSON,
  UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped,
  UpdateWorldExperiencePlaceStudioScriptResponseDataToJSON,
} from './UpdateWorldExperiencePlaceStudioScriptResponseData.ts';

export interface UpdateWorldExperiencePlaceStudioScriptResponse {
  data: UpdateWorldExperiencePlaceStudioScriptResponseData;
}

export function UpdateWorldExperiencePlaceStudioScriptResponseFromJSON(json: any): UpdateWorldExperiencePlaceStudioScriptResponse {
  return UpdateWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceStudioScriptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperiencePlaceStudioScriptResponseToJSON(value?: UpdateWorldExperiencePlaceStudioScriptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperiencePlaceStudioScriptResponseDataToJSON(value.data),
  };
}

