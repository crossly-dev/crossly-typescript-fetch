import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketTaxPredictionResponseRows,
  GetVaultMarketTaxPredictionResponseRowsFromJSON,
  GetVaultMarketTaxPredictionResponseRowsFromJSONTyped,
  GetVaultMarketTaxPredictionResponseRowsToJSON,
} from './GetVaultMarketTaxPredictionResponseRows.ts';
import {
  GetVaultMarketTaxPredictionResponseTotals,
  GetVaultMarketTaxPredictionResponseTotalsFromJSON,
  GetVaultMarketTaxPredictionResponseTotalsFromJSONTyped,
  GetVaultMarketTaxPredictionResponseTotalsToJSON,
} from './GetVaultMarketTaxPredictionResponseTotals.ts';

/**
 * Round 13: prediction-market results as the venue reports them (prediction-markets/tax.ts). Real money only.
 */
export interface GetVaultMarketTaxResponsePredictions {
  rows: Array<GetVaultMarketTaxPredictionResponseRows>;
  totals: GetVaultMarketTaxPredictionResponseTotals;
  note: string;
}

export function GetVaultMarketTaxResponsePredictionsFromJSON(json: any): GetVaultMarketTaxResponsePredictions {
  return GetVaultMarketTaxResponsePredictionsFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponsePredictionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponsePredictions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': ((json['rows'] as Array<any>).map(GetVaultMarketTaxPredictionResponseRowsFromJSON)),
    'totals': GetVaultMarketTaxPredictionResponseTotalsFromJSON(json['totals']),
    'note': json['note'],
  };
}

export function GetVaultMarketTaxResponsePredictionsToJSON(value?: GetVaultMarketTaxResponsePredictions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': ((value.rows as Array<any>).map(GetVaultMarketTaxPredictionResponseRowsToJSON)),
    'totals': GetVaultMarketTaxPredictionResponseTotalsToJSON(value.totals),
    'note': value.note,
  };
}

