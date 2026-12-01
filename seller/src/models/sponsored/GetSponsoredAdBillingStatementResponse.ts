import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingStatementResponseData,
  GetSponsoredAdBillingStatementResponseDataFromJSON,
  GetSponsoredAdBillingStatementResponseDataFromJSONTyped,
  GetSponsoredAdBillingStatementResponseDataToJSON,
} from './GetSponsoredAdBillingStatementResponseData.ts';

export interface GetSponsoredAdBillingStatementResponse {
  data: GetSponsoredAdBillingStatementResponseData;
}

export function GetSponsoredAdBillingStatementResponseFromJSON(json: any): GetSponsoredAdBillingStatementResponse {
  return GetSponsoredAdBillingStatementResponseFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingStatementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetSponsoredAdBillingStatementResponseDataFromJSON(json['data']),
  };
}

export function GetSponsoredAdBillingStatementResponseToJSON(value?: GetSponsoredAdBillingStatementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetSponsoredAdBillingStatementResponseDataToJSON(value.data),
  };
}

