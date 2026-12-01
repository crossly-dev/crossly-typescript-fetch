import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxWalletPaymentQuoteResponseData,
  CreateCbxWalletPaymentQuoteResponseDataFromJSON,
  CreateCbxWalletPaymentQuoteResponseDataFromJSONTyped,
  CreateCbxWalletPaymentQuoteResponseDataToJSON,
} from './CreateCbxWalletPaymentQuoteResponseData.ts';

export interface CreateCbxWalletPaymentQuoteResponse {
  data: CreateCbxWalletPaymentQuoteResponseData;
}

export function CreateCbxWalletPaymentQuoteResponseFromJSON(json: any): CreateCbxWalletPaymentQuoteResponse {
  return CreateCbxWalletPaymentQuoteResponseFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxWalletPaymentQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxWalletPaymentQuoteResponseToJSON(value?: CreateCbxWalletPaymentQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxWalletPaymentQuoteResponseDataToJSON(value.data),
  };
}

