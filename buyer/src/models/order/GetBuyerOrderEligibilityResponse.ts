import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerOrderEligibilityResponseData,
  GetBuyerOrderEligibilityResponseDataFromJSON,
  GetBuyerOrderEligibilityResponseDataFromJSONTyped,
  GetBuyerOrderEligibilityResponseDataToJSON,
} from './GetBuyerOrderEligibilityResponseData.ts';

export interface GetBuyerOrderEligibilityResponse {
  data: GetBuyerOrderEligibilityResponseData;
}

export function GetBuyerOrderEligibilityResponseFromJSON(json: any): GetBuyerOrderEligibilityResponse {
  return GetBuyerOrderEligibilityResponseFromJSONTyped(json, false);
}

export function GetBuyerOrderEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderEligibilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerOrderEligibilityResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerOrderEligibilityResponseToJSON(value?: GetBuyerOrderEligibilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerOrderEligibilityResponseDataToJSON(value.data),
  };
}

