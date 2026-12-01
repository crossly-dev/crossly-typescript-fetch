import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3WalletsItem,
  ListWeb3WalletsItemFromJSON,
  ListWeb3WalletsItemFromJSONTyped,
  ListWeb3WalletsItemToJSON,
} from './ListWeb3WalletsItem.ts';

export interface CreateWeb3WalletVerifyResponse {
  wallet: ListWeb3WalletsItem;
}

export function CreateWeb3WalletVerifyResponseFromJSON(json: any): CreateWeb3WalletVerifyResponse {
  return CreateWeb3WalletVerifyResponseFromJSONTyped(json, false);
}

export function CreateWeb3WalletVerifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3WalletVerifyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wallet': ListWeb3WalletsItemFromJSON(json['wallet']),
  };
}

export function CreateWeb3WalletVerifyResponseToJSON(value?: CreateWeb3WalletVerifyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wallet': ListWeb3WalletsItemToJSON(value.wallet),
  };
}

