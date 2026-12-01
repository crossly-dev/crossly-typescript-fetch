import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceHttpResponseData,
  GetWorldExperienceHttpResponseDataFromJSON,
  GetWorldExperienceHttpResponseDataFromJSONTyped,
  GetWorldExperienceHttpResponseDataToJSON,
} from './GetWorldExperienceHttpResponseData.ts';

export interface GetWorldExperienceHttpResponse {
  data: GetWorldExperienceHttpResponseData;
}

export function GetWorldExperienceHttpResponseFromJSON(json: any): GetWorldExperienceHttpResponse {
  return GetWorldExperienceHttpResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceHttpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceHttpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceHttpResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceHttpResponseToJSON(value?: GetWorldExperienceHttpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceHttpResponseDataToJSON(value.data),
  };
}

