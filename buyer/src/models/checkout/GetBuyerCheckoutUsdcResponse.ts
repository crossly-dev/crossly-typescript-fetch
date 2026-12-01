import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCheckoutUsdcResponseData,
  GetBuyerCheckoutUsdcResponseDataFromJSON,
  GetBuyerCheckoutUsdcResponseDataFromJSONTyped,
  GetBuyerCheckoutUsdcResponseDataToJSON,
} from './GetBuyerCheckoutUsdcResponseData.ts';

export interface GetBuyerCheckoutUsdcResponse {
  data: GetBuyerCheckoutUsdcResponseData;
}

export function GetBuyerCheckoutUsdcResponseFromJSON(json: any): GetBuyerCheckoutUsdcResponse {
  return GetBuyerCheckoutUsdcResponseFromJSONTyped(json, false);
}

export function GetBuyerCheckoutUsdcResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCheckoutUsdcResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCheckoutUsdcResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCheckoutUsdcResponseToJSON(value?: GetBuyerCheckoutUsdcResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCheckoutUsdcResponseDataToJSON(value.data),
  };
}

