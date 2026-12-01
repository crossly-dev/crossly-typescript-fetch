import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookResponseDataPnlIncome,
  GetBookResponseDataPnlIncomeFromJSON,
  GetBookResponseDataPnlIncomeFromJSONTyped,
  GetBookResponseDataPnlIncomeToJSON,
} from './GetBookResponseDataPnlIncome.ts';

export interface GetBookResponseDataPnl {
  income: Array<GetBookResponseDataPnlIncome>;
  cogs: Array<GetBookResponseDataPnlIncome>;
  grossProfit: number;
  expenses: Array<GetBookResponseDataPnlIncome>;
  totalExpenses: number;
  netProfit: number;
}

export function GetBookResponseDataPnlFromJSON(json: any): GetBookResponseDataPnl {
  return GetBookResponseDataPnlFromJSONTyped(json, false);
}

export function GetBookResponseDataPnlFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataPnl {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'income': ((json['income'] as Array<any>).map(GetBookResponseDataPnlIncomeFromJSON)),
    'cogs': ((json['cogs'] as Array<any>).map(GetBookResponseDataPnlIncomeFromJSON)),
    'grossProfit': json['grossProfit'],
    'expenses': ((json['expenses'] as Array<any>).map(GetBookResponseDataPnlIncomeFromJSON)),
    'totalExpenses': json['totalExpenses'],
    'netProfit': json['netProfit'],
  };
}

export function GetBookResponseDataPnlToJSON(value?: GetBookResponseDataPnl | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'income': ((value.income as Array<any>).map(GetBookResponseDataPnlIncomeToJSON)),
    'cogs': ((value.cogs as Array<any>).map(GetBookResponseDataPnlIncomeToJSON)),
    'grossProfit': value.grossProfit,
    'expenses': ((value.expenses as Array<any>).map(GetBookResponseDataPnlIncomeToJSON)),
    'totalExpenses': value.totalExpenses,
    'netProfit': value.netProfit,
  };
}

