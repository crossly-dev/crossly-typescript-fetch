import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3PortfolioResponseHoldings {
  chain: string;
  contract: string;
  tokenId: string;
  name?: string | null;
  collectionName?: string | null;
  imageUrl?: string | null;
  valueWei?: string | null;
  valuedBy?: GetWeb3PortfolioResponseHoldingsValuedByEnum;
  valueUsd?: number | null;
  costWei?: string | null;
  costUsd?: number | null;
  acquiredAt?: string | null;
}

export enum GetWeb3PortfolioResponseHoldingsValuedByEnum {
  Floor = 'floor',
  AvgSale = 'avg_sale',
  LastSale = 'last_sale'
}

export function GetWeb3PortfolioResponseHoldingsFromJSON(json: any): GetWeb3PortfolioResponseHoldings {
  return GetWeb3PortfolioResponseHoldingsFromJSONTyped(json, false);
}

export function GetWeb3PortfolioResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'collectionName': !exists(json, 'collectionName') ? undefined : json['collectionName'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'valueWei': !exists(json, 'valueWei') ? undefined : json['valueWei'],
    'valuedBy': !exists(json, 'valuedBy') ? undefined : json['valuedBy'],
    'valueUsd': !exists(json, 'valueUsd') ? undefined : json['valueUsd'],
    'costWei': !exists(json, 'costWei') ? undefined : json['costWei'],
    'costUsd': !exists(json, 'costUsd') ? undefined : json['costUsd'],
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : json['acquiredAt'],
  };
}

export function GetWeb3PortfolioResponseHoldingsToJSON(value?: GetWeb3PortfolioResponseHoldings | null): any {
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
    'collectionName': value.collectionName,
    'imageUrl': value.imageUrl,
    'valueWei': value.valueWei,
    'valuedBy': value.valuedBy,
    'valueUsd': value.valueUsd,
    'costWei': value.costWei,
    'costUsd': value.costUsd,
    'acquiredAt': value.acquiredAt,
  };
}

