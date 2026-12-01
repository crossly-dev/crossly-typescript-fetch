import { exists, mapValues } from '../../runtime.ts';
export interface GetMembershipResponseBenefits {
  vmMakerTrimBps: number;
  vmTakerTrimBps: number;
  vmRecurringSlots: number;
  vmMarketOpenEarlyMinutes: number;
  vmAlertLimit: number;
  /**
   * Discount on buyer-side DROP fees in the market matcher (auctions are free). 0.25%.
   */
  dropFeeDiscountBps: number;
  /**
   * Discount on the CBX withdrawal service fee. Reduces a fee, mints no tokens.
   */
  cbxWithdrawalFeeDiscountBps: number;
  /**
   * Crossly-native labels priced at cost (our shipping markup waived).
   */
  nativeLabelAtCost: boolean;
  /**
   * How early a member sees drops/boxes/streams before public open.
   */
  earlyAccessMinutes: number;
  /**
   * Market bid auto-bump (the original 365 perk).
   */
  autoBump: boolean;
}

export function GetMembershipResponseBenefitsFromJSON(json: any): GetMembershipResponseBenefits {
  return GetMembershipResponseBenefitsFromJSONTyped(json, false);
}

export function GetMembershipResponseBenefitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMembershipResponseBenefits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vmMakerTrimBps': json['vmMakerTrimBps'],
    'vmTakerTrimBps': json['vmTakerTrimBps'],
    'vmRecurringSlots': json['vmRecurringSlots'],
    'vmMarketOpenEarlyMinutes': json['vmMarketOpenEarlyMinutes'],
    'vmAlertLimit': json['vmAlertLimit'],
    'dropFeeDiscountBps': json['dropFeeDiscountBps'],
    'cbxWithdrawalFeeDiscountBps': json['cbxWithdrawalFeeDiscountBps'],
    'nativeLabelAtCost': json['nativeLabelAtCost'],
    'earlyAccessMinutes': json['earlyAccessMinutes'],
    'autoBump': json['autoBump'],
  };
}

export function GetMembershipResponseBenefitsToJSON(value?: GetMembershipResponseBenefits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vmMakerTrimBps': value.vmMakerTrimBps,
    'vmTakerTrimBps': value.vmTakerTrimBps,
    'vmRecurringSlots': value.vmRecurringSlots,
    'vmMarketOpenEarlyMinutes': value.vmMarketOpenEarlyMinutes,
    'vmAlertLimit': value.vmAlertLimit,
    'dropFeeDiscountBps': value.dropFeeDiscountBps,
    'cbxWithdrawalFeeDiscountBps': value.cbxWithdrawalFeeDiscountBps,
    'nativeLabelAtCost': value.nativeLabelAtCost,
    'earlyAccessMinutes': value.earlyAccessMinutes,
    'autoBump': value.autoBump,
  };
}

