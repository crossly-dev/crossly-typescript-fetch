import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceDraftResponseData,
  GetWorldExperiencePlaceDraftResponseDataFromJSON,
  GetWorldExperiencePlaceDraftResponseDataFromJSONTyped,
  GetWorldExperiencePlaceDraftResponseDataToJSON,
} from './GetWorldExperiencePlaceDraftResponseData.ts';

export interface GetWorldExperiencePlaceDraftResponse {
  data: GetWorldExperiencePlaceDraftResponseData;
}

export function GetWorldExperiencePlaceDraftResponseFromJSON(json: any): GetWorldExperiencePlaceDraftResponse {
  return GetWorldExperiencePlaceDraftResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceDraftResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceDraftResponseToJSON(value?: GetWorldExperiencePlaceDraftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceDraftResponseDataToJSON(value.data),
  };
}

