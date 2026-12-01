import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesValue {
  percentBps?: number | null;
  amountCents?: number | null;
  /**
   * The most one order can get off, whatever the % says.
   */
  maxDiscountCents?: number | null;
  rounding?: CreateDiscountCodeRequestRulesValueRoundingEnum;
}

export enum CreateDiscountCodeRequestRulesValueRoundingEnum {
  None = 'none',
  DownDollar = 'down_dollar',
  NearestDollar = 'nearest_dollar'
}

export function CreateDiscountCodeRequestRulesValueFromJSON(json: any): CreateDiscountCodeRequestRulesValue {
  return CreateDiscountCodeRequestRulesValueFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesValue {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'percentBps': !exists(json, 'percentBps') ? undefined : json['percentBps'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'maxDiscountCents': !exists(json, 'maxDiscountCents') ? undefined : json['maxDiscountCents'],
    'rounding': !exists(json, 'rounding') ? undefined : json['rounding'],
  };
}

export function CreateDiscountCodeRequestRulesValueToJSON(value?: CreateDiscountCodeRequestRulesValue | null): any {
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

