import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceShopResponseData,
  GetWorldExperienceShopResponseDataFromJSON,
  GetWorldExperienceShopResponseDataFromJSONTyped,
  GetWorldExperienceShopResponseDataToJSON,
} from './GetWorldExperienceShopResponseData.ts';

export interface GetWorldExperienceShopResponse {
  data: GetWorldExperienceShopResponseData;
}

export function GetWorldExperienceShopResponseFromJSON(json: any): GetWorldExperienceShopResponse {
  return GetWorldExperienceShopResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceShopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShopResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceShopResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceShopResponseToJSON(value?: GetWorldExperienceShopResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceShopResponseDataToJSON(value.data),
  };
}

