import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingBreakResponseData,
  GetBuyerListingBreakResponseDataFromJSON,
  GetBuyerListingBreakResponseDataFromJSONTyped,
  GetBuyerListingBreakResponseDataToJSON,
} from './GetBuyerListingBreakResponseData.ts';

export interface GetBuyerListingBreakResponse {
  data?: GetBuyerListingBreakResponseData | null;
}

export function GetBuyerListingBreakResponseFromJSON(json: any): GetBuyerListingBreakResponse {
  return GetBuyerListingBreakResponseFromJSONTyped(json, false);
}

export function GetBuyerListingBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBreakResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerListingBreakResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingBreakResponseToJSON(value?: GetBuyerListingBreakResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingBreakResponseDataToJSON(value.data),
  };
}

