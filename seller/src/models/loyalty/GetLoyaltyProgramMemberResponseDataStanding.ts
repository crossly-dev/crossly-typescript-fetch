import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataStanding {
  spendCents: number;
  orders: number;
  points: number;
  balance: number;
}

export function GetLoyaltyProgramMemberResponseDataStandingFromJSON(json: any): GetLoyaltyProgramMemberResponseDataStanding {
  return GetLoyaltyProgramMemberResponseDataStandingFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataStandingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataStanding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendCents': json['spendCents'],
    'orders': json['orders'],
    'points': json['points'],
    'balance': json['balance'],
  };
}

export function GetLoyaltyProgramMemberResponseDataStandingToJSON(value?: GetLoyaltyProgramMemberResponseDataStanding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendCents': value.spendCents,
    'orders': value.orders,
    'points': value.points,
    'balance': value.balance,
  };
}

