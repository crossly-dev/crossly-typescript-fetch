import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionInsightResponseTransfers {
  kind: GetWeb3CollectionInsightResponseTransfersKindEnum;
  tokenId: string;
  from: string;
  to: string;
  txHash: string;
  at?: string | null;
  /**
   * Wei (EVM) or lamports (Solana), for a sale or listing.
   */
  priceWei?: string | null;
  marketplace?: string | null;
}

export enum GetWeb3CollectionInsightResponseTransfersKindEnum {
  Sale = 'sale',
  Listing = 'listing',
  Transfer = 'transfer',
  Mint = 'mint',
  Burn = 'burn'
}

export function GetWeb3CollectionInsightResponseTransfersFromJSON(json: any): GetWeb3CollectionInsightResponseTransfers {
  return GetWeb3CollectionInsightResponseTransfersFromJSONTyped(json, false);
}

export function GetWeb3CollectionInsightResponseTransfersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionInsightResponseTransfers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'tokenId': json['tokenId'],
    'from': json['from'],
    'to': json['to'],
    'txHash': json['txHash'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'marketplace': !exists(json, 'marketplace') ? undefined : json['marketplace'],
  };
}

export function GetWeb3CollectionInsightResponseTransfersToJSON(value?: GetWeb3CollectionInsightResponseTransfers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'tokenId': value.tokenId,
    'from': value.from,
    'to': value.to,
    'txHash': value.txHash,
    'at': value.at,
    'priceWei': value.priceWei,
    'marketplace': value.marketplace,
  };
}

