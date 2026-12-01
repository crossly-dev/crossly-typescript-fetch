import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3StoreWalletSyncResponseData,
  CreateWeb3StoreWalletSyncResponseDataFromJSON,
  CreateWeb3StoreWalletSyncResponseDataFromJSONTyped,
  CreateWeb3StoreWalletSyncResponseDataToJSON,
} from './CreateWeb3StoreWalletSyncResponseData.ts';

export interface CreateWeb3StoreWalletSyncResponse {
  data: CreateWeb3StoreWalletSyncResponseData;
}

export function CreateWeb3StoreWalletSyncResponseFromJSON(json: any): CreateWeb3StoreWalletSyncResponse {
  return CreateWeb3StoreWalletSyncResponseFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletSyncResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletSyncResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWeb3StoreWalletSyncResponseDataFromJSON(json['data']),
  };
}

export function CreateWeb3StoreWalletSyncResponseToJSON(value?: CreateWeb3StoreWalletSyncResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWeb3StoreWalletSyncResponseDataToJSON(value.data),
  };
}

