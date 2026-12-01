import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceRevenueResponseData,
  GetWorldExperienceRevenueResponseDataFromJSON,
  GetWorldExperienceRevenueResponseDataFromJSONTyped,
  GetWorldExperienceRevenueResponseDataToJSON,
} from './GetWorldExperienceRevenueResponseData.ts';

export interface GetWorldExperienceRevenueResponse {
  data: GetWorldExperienceRevenueResponseData;
}

export function GetWorldExperienceRevenueResponseFromJSON(json: any): GetWorldExperienceRevenueResponse {
  return GetWorldExperienceRevenueResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceRevenueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRevenueResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceRevenueResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceRevenueResponseToJSON(value?: GetWorldExperienceRevenueResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceRevenueResponseDataToJSON(value.data),
  };
}

