import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3WalletHoldingResponseDataHoldings {
  key: string;
  chain: string;
  contract: string;
  tokenId: string;
  standard: string;
  balance: number;
  name?: string | null;
  collectionName?: string | null;
  imageUrl?: string | null;
  /**
   * Already an inventory item (live, not archived).
   */
  inInventory: boolean;
}

export function GetWeb3WalletHoldingResponseDataHoldingsFromJSON(json: any): GetWeb3WalletHoldingResponseDataHoldings {
  return GetWeb3WalletHoldingResponseDataHoldingsFromJSONTyped(json, false);
}

export function GetWeb3WalletHoldingResponseDataHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3WalletHoldingResponseDataHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'standard': json['standard'],
    'balance': json['balance'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'inInventory': json['inInventory'],
  };
}

export function GetWeb3WalletHoldingResponseDataHoldingsToJSON(value?: GetWeb3WalletHoldingResponseDataHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'standard': value.standard,
    'balance': value.balance,
    'name': value.name,
    'collectionName': value.collectionName,
    'imageUrl': value.imageUrl,
    'inInventory': value.inInventory,
  };
}

