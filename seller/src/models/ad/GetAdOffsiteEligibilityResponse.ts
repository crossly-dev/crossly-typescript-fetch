import { exists, mapValues } from '../../runtime.ts';
import {
  GetAdOffsiteEligibilityResponseData,
  GetAdOffsiteEligibilityResponseDataFromJSON,
  GetAdOffsiteEligibilityResponseDataFromJSONTyped,
  GetAdOffsiteEligibilityResponseDataToJSON,
} from './GetAdOffsiteEligibilityResponseData.ts';

export interface GetAdOffsiteEligibilityResponse {
  data: GetAdOffsiteEligibilityResponseData;
}

export function GetAdOffsiteEligibilityResponseFromJSON(json: any): GetAdOffsiteEligibilityResponse {
  return GetAdOffsiteEligibilityResponseFromJSONTyped(json, false);
}

export function GetAdOffsiteEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteEligibilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAdOffsiteEligibilityResponseDataFromJSON(json['data']),
  };
}

export function GetAdOffsiteEligibilityResponseToJSON(value?: GetAdOffsiteEligibilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAdOffsiteEligibilityResponseDataToJSON(value.data),
  };
}

