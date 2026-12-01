import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingResponseData,
  GetSponsoredAdBillingResponseDataFromJSON,
  GetSponsoredAdBillingResponseDataFromJSONTyped,
  GetSponsoredAdBillingResponseDataToJSON,
} from './GetSponsoredAdBillingResponseData.ts';

export interface GetSponsoredAdBillingResponse {
  data: GetSponsoredAdBillingResponseData;
}

export function GetSponsoredAdBillingResponseFromJSON(json: any): GetSponsoredAdBillingResponse {
  return GetSponsoredAdBillingResponseFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSponsoredAdBillingResponseDataFromJSON(json['data']),
  };
}

export function GetSponsoredAdBillingResponseToJSON(value?: GetSponsoredAdBillingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSponsoredAdBillingResponseDataToJSON(value.data),
  };
}

