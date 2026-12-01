import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleDropResponseData,
  GetBuyerWholesaleDropResponseDataFromJSON,
  GetBuyerWholesaleDropResponseDataFromJSONTyped,
  GetBuyerWholesaleDropResponseDataToJSON,
} from './GetBuyerWholesaleDropResponseData.ts';

export interface GetBuyerWholesaleDropResponse {
  data: GetBuyerWholesaleDropResponseData;
}

export function GetBuyerWholesaleDropResponseFromJSON(json: any): GetBuyerWholesaleDropResponse {
  return GetBuyerWholesaleDropResponseFromJSONTyped(json, false);
}

export function GetBuyerWholesaleDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerWholesaleDropResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerWholesaleDropResponseToJSON(value?: GetBuyerWholesaleDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerWholesaleDropResponseDataToJSON(value.data),
  };
}

