import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleReorderResponseData,
  GetBuyerWholesaleReorderResponseDataFromJSON,
  GetBuyerWholesaleReorderResponseDataFromJSONTyped,
  GetBuyerWholesaleReorderResponseDataToJSON,
} from './GetBuyerWholesaleReorderResponseData.ts';

export interface GetBuyerWholesaleReorderResponse {
  data: GetBuyerWholesaleReorderResponseData;
}

export function GetBuyerWholesaleReorderResponseFromJSON(json: any): GetBuyerWholesaleReorderResponse {
  return GetBuyerWholesaleReorderResponseFromJSONTyped(json, false);
}

export function GetBuyerWholesaleReorderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleReorderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerWholesaleReorderResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerWholesaleReorderResponseToJSON(value?: GetBuyerWholesaleReorderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerWholesaleReorderResponseDataToJSON(value.data),
  };
}

