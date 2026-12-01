import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleFreightRequestResponseData,
  CreateBuyerWholesaleFreightRequestResponseDataFromJSON,
  CreateBuyerWholesaleFreightRequestResponseDataFromJSONTyped,
  CreateBuyerWholesaleFreightRequestResponseDataToJSON,
} from './CreateBuyerWholesaleFreightRequestResponseData.ts';

export interface CreateBuyerWholesaleFreightRequestResponse {
  data: CreateBuyerWholesaleFreightRequestResponseData;
}

export function CreateBuyerWholesaleFreightRequestResponseFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponse {
  return CreateBuyerWholesaleFreightRequestResponseFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleFreightRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerWholesaleFreightRequestResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerWholesaleFreightRequestResponseToJSON(value?: CreateBuyerWholesaleFreightRequestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerWholesaleFreightRequestResponseDataToJSON(value.data),
  };
}

