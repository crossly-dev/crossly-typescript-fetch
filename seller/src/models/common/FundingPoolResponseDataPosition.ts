import { exists, mapValues } from '../../runtime.ts';
export interface FundingPoolResponseDataPosition {
  shares: string;
  principalBaseUnits: string;
  lockupDays: number;
  lockedUntil?: string | null;
  createdAt: string;
}

export function FundingPoolResponseDataPositionFromJSON(json: any): FundingPoolResponseDataPosition {
  return FundingPoolResponseDataPositionFromJSONTyped(json, false);
}

export function FundingPoolResponseDataPositionFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataPosition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': json['shares'],
    'principalBaseUnits': json['principalBaseUnits'],
    'lockupDays': json['lockupDays'],
    'lockedUntil': !exists(json, 'lockedUntil') ? undefined : json['lockedUntil'],
    'createdAt': json['createdAt'],
  };
}

export function FundingPoolResponseDataPositionToJSON(value?: FundingPoolResponseDataPosition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': value.shares,
    'principalBaseUnits': value.principalBaseUnits,
    'lockupDays': value.lockupDays,
    'lockedUntil': value.lockedUntil,
    'createdAt': value.createdAt,
  };
}

