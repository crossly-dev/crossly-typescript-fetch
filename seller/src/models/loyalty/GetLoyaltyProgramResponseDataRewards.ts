import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramResponseDataRewards {
  id: string;
  pointsCost: number;
  /**
   * How many times one member may redeem it (null = no limit).
   */
  perMemberLimit?: number | null;
  /**
   * How many are left across every member (null = unlimited).
   */
  stock?: number | null;
  active: boolean;
}

export function GetLoyaltyProgramResponseDataRewardsFromJSON(json: any): GetLoyaltyProgramResponseDataRewards {
  return GetLoyaltyProgramResponseDataRewardsFromJSONTyped(json, false);
}

export function GetLoyaltyProgramResponseDataRewardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseDataRewards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'pointsCost': json['pointsCost'],
    'perMemberLimit': !exists(json, 'perMemberLimit') ? undefined : json['perMemberLimit'],
    'stock': !exists(json, 'stock') ? undefined : json['stock'],
    'active': json['active'],
  };
}

export function GetLoyaltyProgramResponseDataRewardsToJSON(value?: GetLoyaltyProgramResponseDataRewards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'pointsCost': value.pointsCost,
    'perMemberLimit': value.perMemberLimit,
    'stock': value.stock,
    'active': value.active,
  };
}

