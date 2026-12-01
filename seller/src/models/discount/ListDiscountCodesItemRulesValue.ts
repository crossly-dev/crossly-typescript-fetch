import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemRulesValue {
  percentBps?: number | null;
  amountCents?: number | null;
  /**
   * The most one order can get off, whatever the % says.
   */
  maxDiscountCents?: number | null;
  rounding: ListDiscountCodesItemRulesValueRoundingEnum;
}

export enum ListDiscountCodesItemRulesValueRoundingEnum {
  None = 'none',
  DownDollar = 'down_dollar',
  NearestDollar = 'nearest_dollar'
}

export function ListDiscountCodesItemRulesValueFromJSON(json: any): ListDiscountCodesItemRulesValue {
  return ListDiscountCodesItemRulesValueFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesValue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'percentBps': !exists(json, 'percentBps') ? undefined : json['percentBps'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'maxDiscountCents': !exists(json, 'maxDiscountCents') ? undefined : json['maxDiscountCents'],
    'rounding': json['rounding'],
  };
}

export function ListDiscountCodesItemRulesValueToJSON(value?: ListDiscountCodesItemRulesValue | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'percentBps': value.percentBps,
    'amountCents': value.amountCents,
    'maxDiscountCents': value.maxDiscountCents,
    'rounding': value.rounding,
  };
}

