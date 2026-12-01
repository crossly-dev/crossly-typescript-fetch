import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingResponseDataFunds,
  GetSponsoredAdBillingResponseDataFundsFromJSON,
  GetSponsoredAdBillingResponseDataFundsFromJSONTyped,
  GetSponsoredAdBillingResponseDataFundsToJSON,
} from './GetSponsoredAdBillingResponseDataFunds.ts';

export interface GetSponsoredAdFundResponse {
  data: GetSponsoredAdBillingResponseDataFunds;
}

export function GetSponsoredAdFundResponseFromJSON(json: any): GetSponsoredAdFundResponse {
  return GetSponsoredAdFundResponseFromJSONTyped(json, false);
}

export function GetSponsoredAdFundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdFundResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSponsoredAdBillingResponseDataFundsFromJSON(json['data']),
  };
}

export function GetSponsoredAdFundResponseToJSON(value?: GetSponsoredAdFundResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSponsoredAdBillingResponseDataFundsToJSON(value.data),
  };
}

