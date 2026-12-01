import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3StoreWalletSyncResponseData,
  CreateWeb3StoreWalletSyncResponseDataFromJSON,
  CreateWeb3StoreWalletSyncResponseDataFromJSONTyped,
  CreateWeb3StoreWalletSyncResponseDataToJSON,
} from './CreateWeb3StoreWalletSyncResponseData.ts';

export interface CreateWeb3WalletSyncResponse {
  summary: CreateWeb3StoreWalletSyncResponseData;
}

export function CreateWeb3WalletSyncResponseFromJSON(json: any): CreateWeb3WalletSyncResponse {
  return CreateWeb3WalletSyncResponseFromJSONTyped(json, false);
}

export function CreateWeb3WalletSyncResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletSyncResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': CreateWeb3StoreWalletSyncResponseDataFromJSON(json['summary']),
  };
}

export function CreateWeb3WalletSyncResponseToJSON(value?: CreateWeb3WalletSyncResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': CreateWeb3StoreWalletSyncResponseDataToJSON(value.summary),
  };
}

