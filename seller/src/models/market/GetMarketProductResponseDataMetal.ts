import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductResponseDataMetal {
  metal: GetMarketProductResponseDataMetalMetalEnum;
  form?: string | null;
  grossWeightMg?: number | null;
  finenessPpm?: number | null;
  /**
   * Null when purity is unknown — no melt is shown, never a guessed one.
   */
  fineTroyOz?: number | null;
  meltCents?: number | null;
  spotCentsPerOz?: number | null;
  spotAt?: string | null;
  spotStale: boolean;
}

export enum GetMarketProductResponseDataMetalMetalEnum {
  Gold = 'gold',
  Silver = 'silver',
  Platinum = 'platinum',
  Palladium = 'palladium'
}

export function GetMarketProductResponseDataMetalFromJSON(json: any): GetMarketProductResponseDataMetal {
  return GetMarketProductResponseDataMetalFromJSONTyped(json, false);
}

export function GetMarketProductResponseDataMetalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataMetal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metal': json['metal'],
    'form': !exists(json, 'form') ? undefined : json['form'],
    'grossWeightMg': !exists(json, 'grossWeightMg') ? undefined : json['grossWeightMg'],
    'finenessPpm': !exists(json, 'finenessPpm') ? undefined : json['finenessPpm'],
    'fineTroyOz': !exists(json, 'fineTroyOz') ? undefined : json['fineTroyOz'],
    'meltCents': !exists(json, 'meltCents') ? undefined : json['meltCents'],
    'spotCentsPerOz': !exists(json, 'spotCentsPerOz') ? undefined : json['spotCentsPerOz'],
    'spotAt': !exists(json, 'spotAt') ? undefined : json['spotAt'],
    'spotStale': json['spotStale'],
  };
}

export function GetMarketProductResponseDataMetalToJSON(value?: GetMarketProductResponseDataMetal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metal': value.metal,
    'form': value.form,
    'grossWeightMg': value.grossWeightMg,
    'finenessPpm': value.finenessPpm,
    'fineTroyOz': value.fineTroyOz,
    'meltCents': value.meltCents,
    'spotCentsPerOz': value.spotCentsPerOz,
    'spotAt': value.spotAt,
    'spotStale': value.spotStale,
  };
}

