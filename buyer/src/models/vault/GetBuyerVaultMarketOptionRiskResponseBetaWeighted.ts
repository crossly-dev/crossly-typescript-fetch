import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSON,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSONTyped,
  GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexToJSON,
} from './GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex.ts';

export interface GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
  index: GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndex;
  indexCents?: number | null;
  deltaIndexUnits?: number | null;
  note: string;
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSON(json: any): GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
  return GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionRiskResponseBetaWeighted {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexFromJSON(json['index']),
    'indexCents': !exists(json, 'indexCents') ? undefined : json['indexCents'],
    'deltaIndexUnits': !exists(json, 'deltaIndexUnits') ? undefined : json['deltaIndexUnits'],
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketOptionRiskResponseBetaWeightedToJSON(value?: GetBuyerVaultMarketOptionRiskResponseBetaWeighted | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': GetBuyerVaultMarketOptionRiskResponseBetaWeightedIndexToJSON(value.index),
    'indexCents': value.indexCents,
    'deltaIndexUnits': value.deltaIndexUnits,
    'note': value.note,
  };
}

