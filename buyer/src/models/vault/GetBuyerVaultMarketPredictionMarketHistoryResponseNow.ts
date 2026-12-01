import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketPredictionMarketHistoryResponseNow {
  volume24hContracts: number;
  probabilityBps?: number | null;
  basis: GetBuyerVaultMarketPredictionMarketHistoryResponseNowBasisEnum;
  quality: string;
  yesBidCents?: number | null;
  yesAskCents?: number | null;
  lastYesCents?: number | null;
  volumeContracts: number;
  openInterest: number;
}

export enum GetBuyerVaultMarketPredictionMarketHistoryResponseNowBasisEnum {
  None = 'none',
  Mid = 'mid',
  Last = 'last'
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSON(json: any): GetBuyerVaultMarketPredictionMarketHistoryResponseNow {
  return GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketHistoryResponseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'volume24hContracts': json['volume24hContracts'],
    'probabilityBps': !exists(json, 'probabilityBps') ? undefined : json['probabilityBps'],
    'basis': json['basis'],
    'quality': json['quality'],
    'yesBidCents': !exists(json, 'yesBidCents') ? undefined : json['yesBidCents'],
    'yesAskCents': !exists(json, 'yesAskCents') ? undefined : json['yesAskCents'],
    'lastYesCents': !exists(json, 'lastYesCents') ? undefined : json['lastYesCents'],
    'volumeContracts': json['volumeContracts'],
    'openInterest': json['openInterest'],
  };
}

export function GetBuyerVaultMarketPredictionMarketHistoryResponseNowToJSON(value?: GetBuyerVaultMarketPredictionMarketHistoryResponseNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'volume24hContracts': value.volume24hContracts,
    'probabilityBps': value.probabilityBps,
    'basis': value.basis,
    'quality': value.quality,
    'yesBidCents': value.yesBidCents,
    'yesAskCents': value.yesAskCents,
    'lastYesCents': value.lastYesCents,
    'volumeContracts': value.volumeContracts,
    'openInterest': value.openInterest,
  };
}

