import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceCollabResponseData,
  GetWorldExperiencePlaceCollabResponseDataFromJSON,
  GetWorldExperiencePlaceCollabResponseDataFromJSONTyped,
  GetWorldExperiencePlaceCollabResponseDataToJSON,
} from './GetWorldExperiencePlaceCollabResponseData.ts';

export interface GetWorldExperiencePlaceCollabResponse {
  data: GetWorldExperiencePlaceCollabResponseData;
}

export function GetWorldExperiencePlaceCollabResponseFromJSON(json: any): GetWorldExperiencePlaceCollabResponse {
  return GetWorldExperiencePlaceCollabResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceCollabResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceCollabResponseToJSON(value?: GetWorldExperiencePlaceCollabResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceCollabResponseDataToJSON(value.data),
  };
}

