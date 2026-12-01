import { exists, mapValues } from '../../runtime.ts';
export interface GetTaxScheduleCResponseExpenses {
  platformFees: number;
  shippingExpenses: number;
  costOfGoodsSold: number;
  carAndTruckMileage: number;
  carAndTruckMiles: number;
  /**
   * Every manual expense category (EXPENSE_CATEGORIES), deductible amounts.
   */
  otherExpenses: number;
}

export function GetTaxScheduleCResponseExpensesFromJSON(json: any): GetTaxScheduleCResponseExpenses {
  return GetTaxScheduleCResponseExpensesFromJSONTyped(json, false);
}

export function GetTaxScheduleCResponseExpensesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTaxScheduleCResponseExpenses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformFees': json['platformFees'],
    'shippingExpenses': json['shippingExpenses'],
    'costOfGoodsSold': json['costOfGoodsSold'],
    'carAndTruckMileage': json['carAndTruckMileage'],
    'carAndTruckMiles': json['carAndTruckMiles'],
    'otherExpenses': json['otherExpenses'],
  };
}

export function GetTaxScheduleCResponseExpensesToJSON(value?: GetTaxScheduleCResponseExpenses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformFees': value.platformFees,
    'shippingExpenses': value.shippingExpenses,
    'costOfGoodsSold': value.costOfGoodsSold,
    'carAndTruckMileage': value.carAndTruckMileage,
    'carAndTruckMiles': value.carAndTruckMiles,
    'otherExpenses': value.otherExpenses,
  };
}

