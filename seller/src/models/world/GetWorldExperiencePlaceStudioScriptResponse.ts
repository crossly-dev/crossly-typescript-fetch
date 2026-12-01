import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioScriptResponseData,
  GetWorldExperiencePlaceStudioScriptResponseDataFromJSON,
  GetWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioScriptResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioScriptResponseData.ts';

export interface GetWorldExperiencePlaceStudioScriptResponse {
  data: GetWorldExperiencePlaceStudioScriptResponseData;
}

export function GetWorldExperiencePlaceStudioScriptResponseFromJSON(json: any): GetWorldExperiencePlaceStudioScriptResponse {
  return GetWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioScriptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioScriptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioScriptResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioScriptResponseToJSON(value?: GetWorldExperiencePlaceStudioScriptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioScriptResponseDataToJSON(value.data),
  };
}

