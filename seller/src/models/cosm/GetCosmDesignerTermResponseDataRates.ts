import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmDesignerTermResponseDataRates {
  primaryCosmShareBps: number;
  primaryCashShareBps: number;
  maxSecondaryRoyaltyBps: number;
  chainUnlockFeeBaseUnits: string;
}

export function GetCosmDesignerTermResponseDataRatesFromJSON(json: any): GetCosmDesignerTermResponseDataRates {
  return GetCosmDesignerTermResponseDataRatesFromJSONTyped(json, false);
}

export function GetCosmDesignerTermResponseDataRatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponseDataRates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'primaryCosmShareBps': json['primaryCosmShareBps'],
    'primaryCashShareBps': json['primaryCashShareBps'],
    'maxSecondaryRoyaltyBps': json['maxSecondaryRoyaltyBps'],
    'chainUnlockFeeBaseUnits': json['chainUnlockFeeBaseUnits'],
  };
}

export function GetCosmDesignerTermResponseDataRatesToJSON(value?: GetCosmDesignerTermResponseDataRates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'primaryCosmShareBps': value.primaryCosmShareBps,
    'primaryCashShareBps': value.primaryCashShareBps,
    'maxSecondaryRoyaltyBps': value.maxSecondaryRoyaltyBps,
    'chainUnlockFeeBaseUnits': value.chainUnlockFeeBaseUnits,
  };
}

