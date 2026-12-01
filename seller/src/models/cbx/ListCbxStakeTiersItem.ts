import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxStakeTiersItem {
  slug: string;
  label: string;
  minBaseUnits: string;
  feeDiscountBps: number;
  earnBoostBps: number;
  cooldownDays: number;
}

export function ListCbxStakeTiersItemFromJSON(json: any): ListCbxStakeTiersItem {
  return ListCbxStakeTiersItemFromJSONTyped(json, false);
}

export function ListCbxStakeTiersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxStakeTiersItem {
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
  };
}

export function ListCbxStakeTiersItemToJSON(value?: ListCbxStakeTiersItem | null): any {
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
  };
}

