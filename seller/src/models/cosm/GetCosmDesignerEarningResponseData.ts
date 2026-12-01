import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmDesignerEarningResponseData {
  cosmRoyaltyBaseUnits: string;
  cashOwedCents: number;
  cashPaidCents: number;
  cashLifetimeCents: number;
}

export function GetCosmDesignerEarningResponseDataFromJSON(json: any): GetCosmDesignerEarningResponseData {
  return GetCosmDesignerEarningResponseDataFromJSONTyped(json, false);
}

export function GetCosmDesignerEarningResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerEarningResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cosmRoyaltyBaseUnits': json['cosmRoyaltyBaseUnits'],
    'cashOwedCents': json['cashOwedCents'],
    'cashPaidCents': json['cashPaidCents'],
    'cashLifetimeCents': json['cashLifetimeCents'],
  };
}

export function GetCosmDesignerEarningResponseDataToJSON(value?: GetCosmDesignerEarningResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cosmRoyaltyBaseUnits': value.cosmRoyaltyBaseUnits,
    'cashOwedCents': value.cashOwedCents,
    'cashPaidCents': value.cashPaidCents,
    'cashLifetimeCents': value.cashLifetimeCents,
  };
}

