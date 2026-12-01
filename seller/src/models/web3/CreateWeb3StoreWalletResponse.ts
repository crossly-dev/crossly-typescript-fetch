import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletsItem,
  ListWeb3StoreWalletsItemFromJSON,
  ListWeb3StoreWalletsItemFromJSONTyped,
  ListWeb3StoreWalletsItemToJSON,
} from './ListWeb3StoreWalletsItem.ts';

export interface CreateWeb3StoreWalletResponse {
  wallet: ListWeb3StoreWalletsItem;
}

export function CreateWeb3StoreWalletResponseFromJSON(json: any): CreateWeb3StoreWalletResponse {
  return CreateWeb3StoreWalletResponseFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wallet': ListWeb3StoreWalletsItemFromJSON(json['wallet']),
  };
}

export function CreateWeb3StoreWalletResponseToJSON(value?: CreateWeb3StoreWalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wallet': ListWeb3StoreWalletsItemToJSON(value.wallet),
  };
}

