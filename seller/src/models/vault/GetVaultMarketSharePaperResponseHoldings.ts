import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSharePaperResponseHoldings {
  seriesId: string;
  code: string;
  shares: number;
  totalShares: number;
  costCents: number;
  referenceCents: number;
  valueCents: number;
  unrealizedCents: number;
  realizedCents: number;
}

export function GetVaultMarketSharePaperResponseHoldingsFromJSON(json: any): GetVaultMarketSharePaperResponseHoldings {
  return GetVaultMarketSharePaperResponseHoldingsFromJSONTyped(json, false);
}

export function GetVaultMarketSharePaperResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePaperResponseHoldings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'code': json['code'],
    'shares': json['shares'],
    'totalShares': json['totalShares'],
    'costCents': json['costCents'],
    'referenceCents': json['referenceCents'],
    'valueCents': json['valueCents'],
    'unrealizedCents': json['unrealizedCents'],
    'realizedCents': json['realizedCents'],
  };
}

export function GetVaultMarketSharePaperResponseHoldingsToJSON(value?: GetVaultMarketSharePaperResponseHoldings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'code': value.code,
    'shares': value.shares,
    'totalShares': value.totalShares,
    'costCents': value.costCents,
    'referenceCents': value.referenceCents,
    'valueCents': value.valueCents,
    'unrealizedCents': value.unrealizedCents,
    'realizedCents': value.realizedCents,
  };
}

