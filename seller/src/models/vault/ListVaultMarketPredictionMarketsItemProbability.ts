import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionMarketsItemProbability {
  label: string;
  practice: boolean;
  bps?: number | null;
  basis: ListVaultMarketPredictionMarketsItemProbabilityBasisEnum;
  quality: string;
}

export enum ListVaultMarketPredictionMarketsItemProbabilityBasisEnum {
  None = 'none',
  Mid = 'mid',
  Last = 'last'
}

export function ListVaultMarketPredictionMarketsItemProbabilityFromJSON(json: any): ListVaultMarketPredictionMarketsItemProbability {
  return ListVaultMarketPredictionMarketsItemProbabilityFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionMarketsItemProbabilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionMarketsItemProbability {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'practice': json['practice'],
    'bps': !exists(json, 'bps') ? undefined : json['bps'],
    'basis': json['basis'],
    'quality': json['quality'],
  };
}

export function ListVaultMarketPredictionMarketsItemProbabilityToJSON(value?: ListVaultMarketPredictionMarketsItemProbability | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'practice': value.practice,
    'bps': value.bps,
    'basis': value.basis,
    'quality': value.quality,
  };
}

