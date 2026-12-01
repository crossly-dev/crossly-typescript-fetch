import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleCatalogApplyResponseData,
  CreateBuyerWholesaleCatalogApplyResponseDataFromJSON,
  CreateBuyerWholesaleCatalogApplyResponseDataFromJSONTyped,
  CreateBuyerWholesaleCatalogApplyResponseDataToJSON,
} from './CreateBuyerWholesaleCatalogApplyResponseData.ts';

export interface CreateBuyerWholesaleCatalogApplyResponse {
  data: CreateBuyerWholesaleCatalogApplyResponseData;
}

export function CreateBuyerWholesaleCatalogApplyResponseFromJSON(json: any): CreateBuyerWholesaleCatalogApplyResponse {
  return CreateBuyerWholesaleCatalogApplyResponseFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleCatalogApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleCatalogApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWholesaleCatalogApplyResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWholesaleCatalogApplyResponseToJSON(value?: CreateBuyerWholesaleCatalogApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWholesaleCatalogApplyResponseDataToJSON(value.data),
  };
}

