import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceStoreResponseData,
  GetWorldExperienceStoreResponseDataFromJSON,
  GetWorldExperienceStoreResponseDataFromJSONTyped,
  GetWorldExperienceStoreResponseDataToJSON,
} from './GetWorldExperienceStoreResponseData.ts';

export interface GetWorldExperienceStoreResponse {
  data: GetWorldExperienceStoreResponseData;
}

export function GetWorldExperienceStoreResponseFromJSON(json: any): GetWorldExperienceStoreResponse {
  return GetWorldExperienceStoreResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceStoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceStoreResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceStoreResponseToJSON(value?: GetWorldExperienceStoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceStoreResponseDataToJSON(value.data),
  };
}

