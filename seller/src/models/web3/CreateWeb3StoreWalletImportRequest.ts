import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3FavoriteRequest,
  CreateWeb3FavoriteRequestFromJSON,
  CreateWeb3FavoriteRequestFromJSONTyped,
  CreateWeb3FavoriteRequestToJSON,
} from './CreateWeb3FavoriteRequest.ts';

export interface CreateWeb3StoreWalletImportRequest {
  tokens: Array<CreateWeb3FavoriteRequest>;
}

export function CreateWeb3StoreWalletImportRequestFromJSON(json: any): CreateWeb3StoreWalletImportRequest {
  return CreateWeb3StoreWalletImportRequestFromJSONTyped(json, false);
}

export function CreateWeb3StoreWalletImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3StoreWalletImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tokens': ((json['tokens'] as Array<any>).map(CreateWeb3FavoriteRequestFromJSON)),
  };
}

export function CreateWeb3StoreWalletImportRequestToJSON(value?: CreateWeb3StoreWalletImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tokens': ((value.tokens as Array<any>).map(CreateWeb3FavoriteRequestToJSON)),
  };
}

