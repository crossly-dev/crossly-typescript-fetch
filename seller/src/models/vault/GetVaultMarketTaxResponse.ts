import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxResponseFiles,
  GetVaultMarketTaxResponseFilesFromJSON,
  GetVaultMarketTaxResponseFilesFromJSONTyped,
  GetVaultMarketTaxResponseFilesToJSON,
} from './GetVaultMarketTaxResponseFiles.ts';
import {
  GetVaultMarketTaxResponseGiftsOut,
  GetVaultMarketTaxResponseGiftsOutFromJSON,
  GetVaultMarketTaxResponseGiftsOutFromJSONTyped,
  GetVaultMarketTaxResponseGiftsOutToJSON,
} from './GetVaultMarketTaxResponseGiftsOut.ts';
import {
  GetVaultMarketTaxResponseIncome,
  GetVaultMarketTaxResponseIncomeFromJSON,
  GetVaultMarketTaxResponseIncomeFromJSONTyped,
  GetVaultMarketTaxResponseIncomeToJSON,
} from './GetVaultMarketTaxResponseIncome.ts';
import {
  GetVaultMarketTaxResponseOptions,
  GetVaultMarketTaxResponseOptionsFromJSON,
  GetVaultMarketTaxResponseOptionsFromJSONTyped,
  GetVaultMarketTaxResponseOptionsToJSON,
} from './GetVaultMarketTaxResponseOptions.ts';
import {
  GetVaultMarketTaxResponsePositions,
  GetVaultMarketTaxResponsePositionsFromJSON,
  GetVaultMarketTaxResponsePositionsFromJSONTyped,
  GetVaultMarketTaxResponsePositionsToJSON,
} from './GetVaultMarketTaxResponsePositions.ts';
import {
  GetVaultMarketTaxResponsePredictions,
  GetVaultMarketTaxResponsePredictionsFromJSON,
  GetVaultMarketTaxResponsePredictionsFromJSONTyped,
  GetVaultMarketTaxResponsePredictionsToJSON,
} from './GetVaultMarketTaxResponsePredictions.ts';
import {
  GetVaultMarketTaxResponsePurchases,
  GetVaultMarketTaxResponsePurchasesFromJSON,
  GetVaultMarketTaxResponsePurchasesFromJSONTyped,
  GetVaultMarketTaxResponsePurchasesToJSON,
} from './GetVaultMarketTaxResponsePurchases.ts';
import {
  GetVaultMarketTaxResponseSales,
  GetVaultMarketTaxResponseSalesFromJSON,
  GetVaultMarketTaxResponseSalesFromJSONTyped,
  GetVaultMarketTaxResponseSalesToJSON,
} from './GetVaultMarketTaxResponseSales.ts';
import {
  GetVaultMarketTaxResponseShares,
  GetVaultMarketTaxResponseSharesFromJSON,
  GetVaultMarketTaxResponseSharesFromJSONTyped,
  GetVaultMarketTaxResponseSharesToJSON,
} from './GetVaultMarketTaxResponseShares.ts';
import {
  GetVaultMarketTaxResponseTotals,
  GetVaultMarketTaxResponseTotalsFromJSON,
  GetVaultMarketTaxResponseTotalsFromJSONTyped,
  GetVaultMarketTaxResponseTotalsToJSON,
} from './GetVaultMarketTaxResponseTotals.ts';

export interface GetVaultMarketTaxResponse {
  files: GetVaultMarketTaxResponseFiles;
  year: number;
  totals: GetVaultMarketTaxResponseTotals;
  sales: Array<GetVaultMarketTaxResponseSales>;
  purchases: Array<GetVaultMarketTaxResponsePurchases>;
  giftsOut: Array<GetVaultMarketTaxResponseGiftsOut>;
  income: GetVaultMarketTaxResponseIncome;
  positions: Array<GetVaultMarketTaxResponsePositions>;
  options?: GetVaultMarketTaxResponseOptions | null;
  notes: Array<string>;
  shares?: GetVaultMarketTaxResponseShares | null;
  predictions?: GetVaultMarketTaxResponsePredictions | null;
}

export function GetVaultMarketTaxResponseFromJSON(json: any): GetVaultMarketTaxResponse {
  return GetVaultMarketTaxResponseFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'files': GetVaultMarketTaxResponseFilesFromJSON(json['files']),
    'year': json['year'],
    'totals': GetVaultMarketTaxResponseTotalsFromJSON(json['totals']),
    'sales': ((json['sales'] as Array<any>).map(GetVaultMarketTaxResponseSalesFromJSON)),
    'purchases': ((json['purchases'] as Array<any>).map(GetVaultMarketTaxResponsePurchasesFromJSON)),
    'giftsOut': ((json['giftsOut'] as Array<any>).map(GetVaultMarketTaxResponseGiftsOutFromJSON)),
    'income': GetVaultMarketTaxResponseIncomeFromJSON(json['income']),
    'positions': ((json['positions'] as Array<any>).map(GetVaultMarketTaxResponsePositionsFromJSON)),
    'options': !exists(json, 'options') ? undefined : GetVaultMarketTaxResponseOptionsFromJSON(json['options']),
    'notes': json['notes'],
    'shares': !exists(json, 'shares') ? undefined : GetVaultMarketTaxResponseSharesFromJSON(json['shares']),
    'predictions': !exists(json, 'predictions') ? undefined : GetVaultMarketTaxResponsePredictionsFromJSON(json['predictions']),
  };
}

export function GetVaultMarketTaxResponseToJSON(value?: GetVaultMarketTaxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'files': GetVaultMarketTaxResponseFilesToJSON(value.files),
    'year': value.year,
    'totals': GetVaultMarketTaxResponseTotalsToJSON(value.totals),
    'sales': ((value.sales as Array<any>).map(GetVaultMarketTaxResponseSalesToJSON)),
    'purchases': ((value.purchases as Array<any>).map(GetVaultMarketTaxResponsePurchasesToJSON)),
    'giftsOut': ((value.giftsOut as Array<any>).map(GetVaultMarketTaxResponseGiftsOutToJSON)),
    'income': GetVaultMarketTaxResponseIncomeToJSON(value.income),
    'positions': ((value.positions as Array<any>).map(GetVaultMarketTaxResponsePositionsToJSON)),
    'options': GetVaultMarketTaxResponseOptionsToJSON(value.options),
    'notes': value.notes,
    'shares': GetVaultMarketTaxResponseSharesToJSON(value.shares),
    'predictions': GetVaultMarketTaxResponsePredictionsToJSON(value.predictions),
  };
}

