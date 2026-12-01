import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3StoreWalletsItem,
  ListWeb3StoreWalletsItemFromJSON,
  ListWeb3StoreWalletsItemFromJSONTyped,
  ListWeb3StoreWalletsItemToJSON,
} from './ListWeb3StoreWalletsItem.ts';

export interface UpdateWeb3StoreWalletResponse {
  data: ListWeb3StoreWalletsItem;
}

export function UpdateWeb3StoreWalletResponseFromJSON(json: any): UpdateWeb3StoreWalletResponse {
  return UpdateWeb3StoreWalletResponseFromJSONTyped(json, false);
}

export function UpdateWeb3StoreWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3StoreWalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWeb3StoreWalletsItemFromJSON(json['data']),
  };
}

export function UpdateWeb3StoreWalletResponseToJSON(value?: UpdateWeb3StoreWalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWeb3StoreWalletsItemToJSON(value.data),
  };
}

