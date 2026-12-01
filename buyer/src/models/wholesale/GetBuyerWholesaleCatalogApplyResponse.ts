import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleCatalogApplyResponseData,
  GetBuyerWholesaleCatalogApplyResponseDataFromJSON,
  GetBuyerWholesaleCatalogApplyResponseDataFromJSONTyped,
  GetBuyerWholesaleCatalogApplyResponseDataToJSON,
} from './GetBuyerWholesaleCatalogApplyResponseData.ts';

export interface GetBuyerWholesaleCatalogApplyResponse {
  data: GetBuyerWholesaleCatalogApplyResponseData;
}

export function GetBuyerWholesaleCatalogApplyResponseFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponse {
  return GetBuyerWholesaleCatalogApplyResponseFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCatalogApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerWholesaleCatalogApplyResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerWholesaleCatalogApplyResponseToJSON(value?: GetBuyerWholesaleCatalogApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerWholesaleCatalogApplyResponseDataToJSON(value.data),
  };
}

