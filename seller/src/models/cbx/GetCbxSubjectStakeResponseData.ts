import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxSubjectStakeResponseData {
  balanceBaseUnits: string;
  stakedBaseUnits: string;
  availableBaseUnits: string;
  tierSlug?: string | null;
  feeDiscountBps: number;
  earnBoostBps: number;
  status?: string | null;
  unlocksAt?: string | null;
}

export function GetCbxSubjectStakeResponseDataFromJSON(json: any): GetCbxSubjectStakeResponseData {
  return GetCbxSubjectStakeResponseDataFromJSONTyped(json, false);
}

export function GetCbxSubjectStakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectStakeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'balanceBaseUnits': json['balanceBaseUnits'],
    'stakedBaseUnits': json['stakedBaseUnits'],
    'availableBaseUnits': json['availableBaseUnits'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'feeDiscountBps': json['feeDiscountBps'],
    'earnBoostBps': json['earnBoostBps'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'unlocksAt': !exists(json, 'unlocksAt') ? undefined : json['unlocksAt'],
  };
}

export function GetCbxSubjectStakeResponseDataToJSON(value?: GetCbxSubjectStakeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'balanceBaseUnits': value.balanceBaseUnits,
    'stakedBaseUnits': value.stakedBaseUnits,
    'availableBaseUnits': value.availableBaseUnits,
    'tierSlug': value.tierSlug,
    'feeDiscountBps': value.feeDiscountBps,
    'earnBoostBps': value.earnBoostBps,
    'status': value.status,
    'unlocksAt': value.unlocksAt,
  };
}

