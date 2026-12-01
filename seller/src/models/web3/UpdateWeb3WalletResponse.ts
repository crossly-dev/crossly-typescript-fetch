import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3WalletsItem,
  ListWeb3WalletsItemFromJSON,
  ListWeb3WalletsItemFromJSONTyped,
  ListWeb3WalletsItemToJSON,
} from './ListWeb3WalletsItem.ts';

export interface UpdateWeb3WalletResponse {
  data: ListWeb3WalletsItem;
}

export function UpdateWeb3WalletResponseFromJSON(json: any): UpdateWeb3WalletResponse {
  return UpdateWeb3WalletResponseFromJSONTyped(json, false);
}

export function UpdateWeb3WalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3WalletResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWeb3WalletsItemFromJSON(json['data']),
  };
}

export function UpdateWeb3WalletResponseToJSON(value?: UpdateWeb3WalletResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWeb3WalletsItemToJSON(value.data),
  };
}

