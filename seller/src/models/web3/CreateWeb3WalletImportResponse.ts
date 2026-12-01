import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3WalletImportResponseData,
  CreateWeb3WalletImportResponseDataFromJSON,
  CreateWeb3WalletImportResponseDataFromJSONTyped,
  CreateWeb3WalletImportResponseDataToJSON,
} from './CreateWeb3WalletImportResponseData.ts';

export interface CreateWeb3WalletImportResponse {
  data: CreateWeb3WalletImportResponseData;
}

export function CreateWeb3WalletImportResponseFromJSON(json: any): CreateWeb3WalletImportResponse {
  return CreateWeb3WalletImportResponseFromJSONTyped(json, false);
}

export function CreateWeb3WalletImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWeb3WalletImportResponseDataFromJSON(json['data']),
  };
}

export function CreateWeb3WalletImportResponseToJSON(value?: CreateWeb3WalletImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWeb3WalletImportResponseDataToJSON(value.data),
  };
}

