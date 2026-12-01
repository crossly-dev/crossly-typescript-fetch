import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxWalletVerifyResponseData,
  CreateCbxWalletVerifyResponseDataFromJSON,
  CreateCbxWalletVerifyResponseDataFromJSONTyped,
  CreateCbxWalletVerifyResponseDataToJSON,
} from './CreateCbxWalletVerifyResponseData.ts';

export interface CreateCbxWalletVerifyResponse {
  data: CreateCbxWalletVerifyResponseData;
}

export function CreateCbxWalletVerifyResponseFromJSON(json: any): CreateCbxWalletVerifyResponse {
  return CreateCbxWalletVerifyResponseFromJSONTyped(json, false);
}

export function CreateCbxWalletVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletVerifyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxWalletVerifyResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxWalletVerifyResponseToJSON(value?: CreateCbxWalletVerifyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxWalletVerifyResponseDataToJSON(value.data),
  };
}

