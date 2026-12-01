import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAdCreditPurchaseResponseData,
  CreateCbxAdCreditPurchaseResponseDataFromJSON,
  CreateCbxAdCreditPurchaseResponseDataFromJSONTyped,
  CreateCbxAdCreditPurchaseResponseDataToJSON,
} from './CreateCbxAdCreditPurchaseResponseData.ts';

export interface CreateCbxAdCreditPurchaseResponse {
  data: CreateCbxAdCreditPurchaseResponseData;
}

export function CreateCbxAdCreditPurchaseResponseFromJSON(json: any): CreateCbxAdCreditPurchaseResponse {
  return CreateCbxAdCreditPurchaseResponseFromJSONTyped(json, false);
}

export function CreateCbxAdCreditPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxAdCreditPurchaseResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxAdCreditPurchaseResponseToJSON(value?: CreateCbxAdCreditPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxAdCreditPurchaseResponseDataToJSON(value.data),
  };
}

