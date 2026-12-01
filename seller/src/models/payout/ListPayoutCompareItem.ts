import { exists, mapValues } from '../../runtime.ts';
export interface ListPayoutCompareItem {
  platform: string;
  grossCents: number;
  feeCents: number;
  feeSource: ListPayoutCompareItemFeeSourceEnum;
  shippingCents: number;
  shippingSource: ListPayoutCompareItemShippingSourceEnum;
  netCents: number;
  /**
   * Net as a percentage of gross, for comparing across price points.
   */
  takeHomePct: number;
  /**
   * What we assumed, in the seller's words. Never empty when we guessed.
   */
  assumptions: Array<string>;
}

export enum ListPayoutCompareItemFeeSourceEnum {
  Exact = 'exact',
  Estimated = 'estimated'
}/**
*/
export enum ListPayoutCompareItemShippingSourceEnum {
  Unknown = 'unknown',
  None = 'none',
  Quoted = 'quoted',
  PlatformLabel = 'platform_label',
  BuyerPaid = 'buyer_paid'
}

export function ListPayoutCompareItemFromJSON(json: any): ListPayoutCompareItem {
  return ListPayoutCompareItemFromJSONTyped(json, false);
}

export function ListPayoutCompareItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPayoutCompareItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'grossCents': json['grossCents'],
    'feeCents': json['feeCents'],
    'feeSource': json['feeSource'],
    'shippingCents': json['shippingCents'],
    'shippingSource': json['shippingSource'],
    'netCents': json['netCents'],
    'takeHomePct': json['takeHomePct'],
    'assumptions': json['assumptions'],
  };
}

export function ListPayoutCompareItemToJSON(value?: ListPayoutCompareItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'grossCents': value.grossCents,
    'feeCents': value.feeCents,
    'feeSource': value.feeSource,
    'shippingCents': value.shippingCents,
    'shippingSource': value.shippingSource,
    'netCents': value.netCents,
    'takeHomePct': value.takeHomePct,
    'assumptions': value.assumptions,
  };
}

