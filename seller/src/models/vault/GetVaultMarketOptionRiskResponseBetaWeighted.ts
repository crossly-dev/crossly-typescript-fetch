import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface GetVaultMarketOptionRiskResponseBetaWeighted {
  index: NameSlug;
  indexCents?: number | null;
  deltaIndexUnits?: number | null;
  note: string;
}

export function GetVaultMarketOptionRiskResponseBetaWeightedFromJSON(json: any): GetVaultMarketOptionRiskResponseBetaWeighted {
  return GetVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json, false);
}

export function GetVaultMarketOptionRiskResponseBetaWeightedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponseBetaWeighted {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': NameSlugFromJSON(json['index']),
    'indexCents': !exists(json, 'indexCents') ? undefined : json['indexCents'],
    'deltaIndexUnits': !exists(json, 'deltaIndexUnits') ? undefined : json['deltaIndexUnits'],
    'note': json['note'],
  };
}

export function GetVaultMarketOptionRiskResponseBetaWeightedToJSON(value?: GetVaultMarketOptionRiskResponseBetaWeighted | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': NameSlugToJSON(value.index),
    'indexCents': value.indexCents,
    'deltaIndexUnits': value.deltaIndexUnits,
    'note': value.note,
  };
}

