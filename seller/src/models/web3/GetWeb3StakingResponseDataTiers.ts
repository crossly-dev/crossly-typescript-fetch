import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3StakingResponseDataTiers {
  slug: string;
  label: string;
  minBaseUnits: string;
  feeDiscountBps: number;
  earnBoostBps: number;
  cooldownDays: number;
  perks: Array<string>;
}

export function GetWeb3StakingResponseDataTiersFromJSON(json: any): GetWeb3StakingResponseDataTiers {
  return GetWeb3StakingResponseDataTiersFromJSONTyped(json, false);
}

export function GetWeb3StakingResponseDataTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StakingResponseDataTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'label': json['label'],
    'minBaseUnits': json['minBaseUnits'],
    'feeDiscountBps': json['feeDiscountBps'],
    'earnBoostBps': json['earnBoostBps'],
    'cooldownDays': json['cooldownDays'],
    'perks': json['perks'],
  };
}

export function GetWeb3StakingResponseDataTiersToJSON(value?: GetWeb3StakingResponseDataTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'label': value.label,
    'minBaseUnits': value.minBaseUnits,
    'feeDiscountBps': value.feeDiscountBps,
    'earnBoostBps': value.earnBoostBps,
    'cooldownDays': value.cooldownDays,
    'perks': value.perks,
  };
}

