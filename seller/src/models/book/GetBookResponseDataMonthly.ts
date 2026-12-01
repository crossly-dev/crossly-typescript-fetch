import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataMonthly {
  month: string;
  netSalesCents: number;
  cogsCents: number;
  feesCents: number;
  shippingCents: number;
  otherExpensesCents: number;
  netProfitCents: number;
}

export function GetBookResponseDataMonthlyFromJSON(json: any): GetBookResponseDataMonthly {
  return GetBookResponseDataMonthlyFromJSONTyped(json, false);
}

export function GetBookResponseDataMonthlyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataMonthly {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'netSalesCents': json['netSalesCents'],
    'cogsCents': json['cogsCents'],
    'feesCents': json['feesCents'],
    'shippingCents': json['shippingCents'],
    'otherExpensesCents': json['otherExpensesCents'],
    'netProfitCents': json['netProfitCents'],
  };
}

export function GetBookResponseDataMonthlyToJSON(value?: GetBookResponseDataMonthly | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'netSalesCents': value.netSalesCents,
    'cogsCents': value.cogsCents,
    'feesCents': value.feesCents,
    'shippingCents': value.shippingCents,
    'otherExpensesCents': value.otherExpensesCents,
    'netProfitCents': value.netProfitCents,
  };
}

