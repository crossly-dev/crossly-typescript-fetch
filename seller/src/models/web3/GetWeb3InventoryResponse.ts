import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3InventoryResponseNft,
  GetWeb3InventoryResponseNftFromJSON,
  GetWeb3InventoryResponseNftFromJSONTyped,
  GetWeb3InventoryResponseNftToJSON,
} from './GetWeb3InventoryResponseNft.ts';

export interface GetWeb3InventoryResponse {
  nft?: GetWeb3InventoryResponseNft | null;
}

export function GetWeb3InventoryResponseFromJSON(json: any): GetWeb3InventoryResponse {
  return GetWeb3InventoryResponseFromJSONTyped(json, false);
}

export function GetWeb3InventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3InventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nft': !exists(json, 'nft') ? undefined : GetWeb3InventoryResponseNftFromJSON(json['nft']),
  };
}

export function GetWeb3InventoryResponseToJSON(value?: GetWeb3InventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nft': GetWeb3InventoryResponseNftToJSON(value.nft),
  };
}

