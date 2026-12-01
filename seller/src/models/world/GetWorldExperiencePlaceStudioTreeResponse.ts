import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioTreeResponseData,
  GetWorldExperiencePlaceStudioTreeResponseDataFromJSON,
  GetWorldExperiencePlaceStudioTreeResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioTreeResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioTreeResponseData.ts';

export interface GetWorldExperiencePlaceStudioTreeResponse {
  data: GetWorldExperiencePlaceStudioTreeResponseData;
}

export function GetWorldExperiencePlaceStudioTreeResponseFromJSON(json: any): GetWorldExperiencePlaceStudioTreeResponse {
  return GetWorldExperiencePlaceStudioTreeResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioTreeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioTreeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioTreeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioTreeResponseToJSON(value?: GetWorldExperiencePlaceStudioTreeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioTreeResponseDataToJSON(value.data),
  };
}

