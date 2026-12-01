import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontRequirementResponseData,
  GetStorefrontRequirementResponseDataFromJSON,
  GetStorefrontRequirementResponseDataFromJSONTyped,
  GetStorefrontRequirementResponseDataToJSON,
} from './GetStorefrontRequirementResponseData.ts';

export interface GetStorefrontRequirementResponse {
  data: GetStorefrontRequirementResponseData;
}

export function GetStorefrontRequirementResponseFromJSON(json: any): GetStorefrontRequirementResponse {
  return GetStorefrontRequirementResponseFromJSONTyped(json, false);
}

export function GetStorefrontRequirementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontRequirementResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontRequirementResponseToJSON(value?: GetStorefrontRequirementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontRequirementResponseDataToJSON(value.data),
  };
}

