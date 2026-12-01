import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerRentalEligibilityResponseData,
  GetBuyerRentalEligibilityResponseDataFromJSON,
  GetBuyerRentalEligibilityResponseDataFromJSONTyped,
  GetBuyerRentalEligibilityResponseDataToJSON,
} from './GetBuyerRentalEligibilityResponseData.ts';

export interface GetBuyerRentalEligibilityResponse {
  data: GetBuyerRentalEligibilityResponseData;
}

export function GetBuyerRentalEligibilityResponseFromJSON(json: any): GetBuyerRentalEligibilityResponse {
  return GetBuyerRentalEligibilityResponseFromJSONTyped(json, false);
}

export function GetBuyerRentalEligibilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalEligibilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerRentalEligibilityResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerRentalEligibilityResponseToJSON(value?: GetBuyerRentalEligibilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerRentalEligibilityResponseDataToJSON(value.data),
  };
}

