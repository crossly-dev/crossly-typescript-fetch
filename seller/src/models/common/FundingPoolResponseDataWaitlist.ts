import { exists, mapValues } from '../../runtime.ts';
export interface FundingPoolResponseDataWaitlist {
  position: number;
  joinedAt: string;
}

export function FundingPoolResponseDataWaitlistFromJSON(json: any): FundingPoolResponseDataWaitlist {
  return FundingPoolResponseDataWaitlistFromJSONTyped(json, false);
}

export function FundingPoolResponseDataWaitlistFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataWaitlist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': json['position'],
    'joinedAt': json['joinedAt'],
  };
}

export function FundingPoolResponseDataWaitlistToJSON(value?: FundingPoolResponseDataWaitlist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
    'joinedAt': value.joinedAt,
  };
}

