import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioFindResponseData,
  GetWorldExperiencePlaceStudioFindResponseDataFromJSON,
  GetWorldExperiencePlaceStudioFindResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioFindResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioFindResponseData.ts';

export interface GetWorldExperiencePlaceStudioFindResponse {
  data: GetWorldExperiencePlaceStudioFindResponseData;
}

export function GetWorldExperiencePlaceStudioFindResponseFromJSON(json: any): GetWorldExperiencePlaceStudioFindResponse {
  return GetWorldExperiencePlaceStudioFindResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioFindResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioFindResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioFindResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioFindResponseToJSON(value?: GetWorldExperiencePlaceStudioFindResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioFindResponseDataToJSON(value.data),
  };
}

