import { exists, mapValues } from '../../runtime.ts';
/**
 * A code to try at the retailer, when there is one worth trying.
 * 
 * Separate from the fact chips because it is the one thing on this card the
 * buyer has to CARRY somewhere — chips are read and forgotten, a code is
 * copied. Null unless the recommendation is a retailer and a live code
 * clears the offer's minimum spend.
 */
export interface CreateBuyerLockonConfirmResponseHudCoupon {
  code: string;
  /**
   * "saves about $12" when measured, "code available" when not. Never a lie.
   */
  savingLabel: string;
  /**
   * True when `savingLabel` rests on real measured outcomes.
   */
  measured: boolean;
}

export function CreateBuyerLockonConfirmResponseHudCouponFromJSON(json: any): CreateBuyerLockonConfirmResponseHudCoupon {
  return CreateBuyerLockonConfirmResponseHudCouponFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseHudCouponFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseHudCoupon {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'savingLabel': json['savingLabel'],
    'measured': json['measured'],
  };
}

export function CreateBuyerLockonConfirmResponseHudCouponToJSON(value?: CreateBuyerLockonConfirmResponseHudCoupon | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'savingLabel': value.savingLabel,
    'measured': value.measured,
  };
}

