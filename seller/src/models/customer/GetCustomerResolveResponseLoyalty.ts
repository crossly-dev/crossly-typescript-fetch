import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResolveResponseLoyalty {
  clubId: string;
  clubName: string;
  tierName?: string | null;
  tierColor?: string | null;
  points: number;
  spendCents: number;
  orders: number;
}

export function GetCustomerResolveResponseLoyaltyFromJSON(json: any): GetCustomerResolveResponseLoyalty {
  return GetCustomerResolveResponseLoyaltyFromJSONTyped(json, false);
}

export function GetCustomerResolveResponseLoyaltyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseLoyalty {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clubId': json['clubId'],
    'clubName': json['clubName'],
    'tierName': !exists(json, 'tierName') ? undefined : json['tierName'],
    'tierColor': !exists(json, 'tierColor') ? undefined : json['tierColor'],
    'points': json['points'],
    'spendCents': json['spendCents'],
    'orders': json['orders'],
  };
}

export function GetCustomerResolveResponseLoyaltyToJSON(value?: GetCustomerResolveResponseLoyalty | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clubId': value.clubId,
    'clubName': value.clubName,
    'tierName': value.tierName,
    'tierColor': value.tierColor,
    'points': value.points,
    'spendCents': value.spendCents,
    'orders': value.orders,
  };
}

