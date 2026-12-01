import { exists, mapValues } from '../../runtime.ts';
/**
 * A code worth trying at the recommended retailer, with the cashback
 * already on `offsite.buyerCashbackCents`.
 * 
 * `hud.coupon.measured` says whether the saving figure rests on real
 * outcomes. Render the two differently: an unmeasured code is worth
 * offering and its saving is not a number we have.
 */
export interface CreateBuyerLockonConfirmResponseCoupon {
  code: string;
  title?: string | null;
  /**
   * Median MEASURED saving across recent successes, in cents. Null when the
   * code has never been measured — shown as "code available" rather than as a
   * number, because an invented figure is the one thing that turns a helpful
   * overlay into a liar.
   */
  estimatedSavingCents?: number | null;
  minSpendCents?: number | null;
  /**
   * So a claim is checkable rather than asserted.
   */
  recentSuccesses: number;
  recentAttempts: number;
}

export function CreateBuyerLockonConfirmResponseCouponFromJSON(json: any): CreateBuyerLockonConfirmResponseCoupon {
  return CreateBuyerLockonConfirmResponseCouponFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseCouponFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseCoupon {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'estimatedSavingCents': !exists(json, 'estimatedSavingCents') ? undefined : json['estimatedSavingCents'],
    'minSpendCents': !exists(json, 'minSpendCents') ? undefined : json['minSpendCents'],
    'recentSuccesses': json['recentSuccesses'],
    'recentAttempts': json['recentAttempts'],
  };
}

export function CreateBuyerLockonConfirmResponseCouponToJSON(value?: CreateBuyerLockonConfirmResponseCoupon | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'title': value.title,
    'estimatedSavingCents': value.estimatedSavingCents,
    'minSpendCents': value.minSpendCents,
    'recentSuccesses': value.recentSuccesses,
    'recentAttempts': value.recentAttempts,
  };
}

