import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarkResponseRelated {
  relatedKey: string;
  relation: string;
  label?: string | null;
  ratio: number;
  logScale: number;
  pairDays: number;
  effectiveDays: number;
  learnedAt: string;
}

export function GetVaultMarketMarkResponseRelatedFromJSON(json: any): GetVaultMarketMarkResponseRelated {
  return GetVaultMarketMarkResponseRelatedFromJSONTyped(json, false);
}

export function GetVaultMarketMarkResponseRelatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarkResponseRelated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'relatedKey': json['relatedKey'],
    'relation': json['relation'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'ratio': json['ratio'],
    'logScale': json['logScale'],
    'pairDays': json['pairDays'],
    'effectiveDays': json['effectiveDays'],
    'learnedAt': json['learnedAt'],
  };
}

export function GetVaultMarketMarkResponseRelatedToJSON(value?: GetVaultMarketMarkResponseRelated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'relatedKey': value.relatedKey,
    'relation': value.relation,
    'label': value.label,
    'ratio': value.ratio,
    'logScale': value.logScale,
    'pairDays': value.pairDays,
    'effectiveDays': value.effectiveDays,
    'learnedAt': value.learnedAt,
  };
}

