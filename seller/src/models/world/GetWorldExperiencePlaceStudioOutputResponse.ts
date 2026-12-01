import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioOutputResponseData,
  GetWorldExperiencePlaceStudioOutputResponseDataFromJSON,
  GetWorldExperiencePlaceStudioOutputResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioOutputResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioOutputResponseData.ts';

export interface GetWorldExperiencePlaceStudioOutputResponse {
  data: GetWorldExperiencePlaceStudioOutputResponseData;
}

export function GetWorldExperiencePlaceStudioOutputResponseFromJSON(json: any): GetWorldExperiencePlaceStudioOutputResponse {
  return GetWorldExperiencePlaceStudioOutputResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioOutputResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioOutputResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioOutputResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioOutputResponseToJSON(value?: GetWorldExperiencePlaceStudioOutputResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioOutputResponseDataToJSON(value.data),
  };
}

