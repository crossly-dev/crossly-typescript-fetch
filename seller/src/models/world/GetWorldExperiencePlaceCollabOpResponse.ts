import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceCollabOpResponseData,
  GetWorldExperiencePlaceCollabOpResponseDataFromJSON,
  GetWorldExperiencePlaceCollabOpResponseDataFromJSONTyped,
  GetWorldExperiencePlaceCollabOpResponseDataToJSON,
} from './GetWorldExperiencePlaceCollabOpResponseData.ts';

export interface GetWorldExperiencePlaceCollabOpResponse {
  data: GetWorldExperiencePlaceCollabOpResponseData;
}

export function GetWorldExperiencePlaceCollabOpResponseFromJSON(json: any): GetWorldExperiencePlaceCollabOpResponse {
  return GetWorldExperiencePlaceCollabOpResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabOpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabOpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceCollabOpResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceCollabOpResponseToJSON(value?: GetWorldExperiencePlaceCollabOpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceCollabOpResponseDataToJSON(value.data),
  };
}

