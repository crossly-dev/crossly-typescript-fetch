import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldConventionStatusPageResponseMoney {
  boothFeesCents: number;
  boothFeesPaid: number;
  boothFeesOwed: number;
}

export function GetWorldConventionStatusPageResponseMoneyFromJSON(json: any): GetWorldConventionStatusPageResponseMoney {
  return GetWorldConventionStatusPageResponseMoneyFromJSONTyped(json, false);
}

export function GetWorldConventionStatusPageResponseMoneyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponseMoney {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'boothFeesCents': json['boothFeesCents'],
    'boothFeesPaid': json['boothFeesPaid'],
    'boothFeesOwed': json['boothFeesOwed'],
  };
}

export function GetWorldConventionStatusPageResponseMoneyToJSON(value?: GetWorldConventionStatusPageResponseMoney | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'boothFeesCents': value.boothFeesCents,
    'boothFeesPaid': value.boothFeesPaid,
    'boothFeesOwed': value.boothFeesOwed,
  };
}

