import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioInstanceResponseData,
  GetWorldExperiencePlaceStudioInstanceResponseDataFromJSON,
  GetWorldExperiencePlaceStudioInstanceResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioInstanceResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioInstanceResponseData.ts';

export interface GetWorldExperiencePlaceStudioInstanceResponse {
  data: GetWorldExperiencePlaceStudioInstanceResponseData;
}

export function GetWorldExperiencePlaceStudioInstanceResponseFromJSON(json: any): GetWorldExperiencePlaceStudioInstanceResponse {
  return GetWorldExperiencePlaceStudioInstanceResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioInstanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioInstanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioInstanceResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioInstanceResponseToJSON(value?: GetWorldExperiencePlaceStudioInstanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioInstanceResponseDataToJSON(value.data),
  };
}

