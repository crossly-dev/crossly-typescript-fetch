import { exists, mapValues } from '../../runtime.ts';
import {
  NameSlug,
  NameSlugFromJSON,
  NameSlugFromJSONTyped,
  NameSlugToJSON,
} from '../common/NameSlug.ts';

export interface GetVaultMarketCorrelationResponse {
  label: string;
  derived: boolean;
  weeks: number;
  minPairWeeks: number;
  insufficient: boolean;
  reason?: string | null;
  indexes: Array<NameSlug>;
  rho: Array<Array<number>>;
  n: Array<Array<number>>;
  asOf: string;
}

export function GetVaultMarketCorrelationResponseFromJSON(json: any): GetVaultMarketCorrelationResponse {
  return GetVaultMarketCorrelationResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCorrelationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCorrelationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'derived': json['derived'],
    'weeks': json['weeks'],
    'minPairWeeks': json['minPairWeeks'],
    'insufficient': json['insufficient'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'indexes': ((json['indexes'] as Array<any>).map(NameSlugFromJSON)),
    'rho': json['rho'],
    'n': json['n'],
    'asOf': json['asOf'],
  };
}

export function GetVaultMarketCorrelationResponseToJSON(value?: GetVaultMarketCorrelationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'derived': value.derived,
    'weeks': value.weeks,
    'minPairWeeks': value.minPairWeeks,
    'insufficient': value.insufficient,
    'reason': value.reason,
    'indexes': ((value.indexes as Array<any>).map(NameSlugToJSON)),
    'rho': value.rho,
    'n': value.n,
    'asOf': value.asOf,
  };
}

