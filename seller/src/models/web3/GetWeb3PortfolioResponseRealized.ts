import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3PortfolioResponseRealized {
  chain: string;
  contract: string;
  tokenId: string;
  name?: string | null;
  soldAt: string;
  marketplace: string;
  proceedsWei?: string | null;
  costWei?: string | null;
  acquiredAt?: string | null;
  gainWei?: string | null;
  proceedsUsd?: number | null;
  costUsd?: number | null;
  gainUsd?: number | null;
  txHash?: string | null;
}

export function GetWeb3PortfolioResponseRealizedFromJSON(json: any): GetWeb3PortfolioResponseRealized {
  return GetWeb3PortfolioResponseRealizedFromJSONTyped(json, false);
}

export function GetWeb3PortfolioResponseRealizedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseRealized {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'soldAt': json['soldAt'],
    'marketplace': json['marketplace'],
    'proceedsWei': !exists(json, 'proceedsWei') ? undefined : json['proceedsWei'],
    'costWei': !exists(json, 'costWei') ? undefined : json['costWei'],
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : json['acquiredAt'],
    'gainWei': !exists(json, 'gainWei') ? undefined : json['gainWei'],
    'proceedsUsd': !exists(json, 'proceedsUsd') ? undefined : json['proceedsUsd'],
    'costUsd': !exists(json, 'costUsd') ? undefined : json['costUsd'],
    'gainUsd': !exists(json, 'gainUsd') ? undefined : json['gainUsd'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
  };
}

export function GetWeb3PortfolioResponseRealizedToJSON(value?: GetWeb3PortfolioResponseRealized | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'name': value.name,
    'soldAt': value.soldAt,
    'marketplace': value.marketplace,
    'proceedsWei': value.proceedsWei,
    'costWei': value.costWei,
    'acquiredAt': value.acquiredAt,
    'gainWei': value.gainWei,
    'proceedsUsd': value.proceedsUsd,
    'costUsd': value.costUsd,
    'gainUsd': value.gainUsd,
    'txHash': value.txHash,
  };
}

