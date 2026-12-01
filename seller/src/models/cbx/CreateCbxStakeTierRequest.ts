import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxStakeTierRequest {
  slug: string;
  label: string;
  minBaseUnits: any | null;
  feeDiscountBps?: number;
  earnBoostBps?: number;
  cooldownDays?: number;
}

export function CreateCbxStakeTierRequestFromJSON(json: any): CreateCbxStakeTierRequest {
  return CreateCbxStakeTierRequestFromJSONTyped(json, false);
}

export function CreateCbxStakeTierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'label': json['label'],
    'minBaseUnits': json['minBaseUnits'],
    'feeDiscountBps': !exists(json, 'feeDiscountBps') ? undefined : json['feeDiscountBps'],
    'earnBoostBps': !exists(json, 'earnBoostBps') ? undefined : json['earnBoostBps'],
    'cooldownDays': !exists(json, 'cooldownDays') ? undefined : json['cooldownDays'],
  };
}

export function CreateCbxStakeTierRequestToJSON(value?: CreateCbxStakeTierRequest | null): any {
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

