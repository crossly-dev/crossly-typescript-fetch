import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionBoardResponseRows,
  GetBuyerVaultMarketPredictionBoardResponseRowsFromJSON,
  GetBuyerVaultMarketPredictionBoardResponseRowsFromJSONTyped,
  GetBuyerVaultMarketPredictionBoardResponseRowsToJSON,
} from './GetBuyerVaultMarketPredictionBoardResponseRows.ts';

export interface GetBuyerVaultMarketPredictionBoardResponse {
  asOf: string;
  rows: Array<GetBuyerVaultMarketPredictionBoardResponseRows>;
  note: string;
}

export function GetBuyerVaultMarketPredictionBoardResponseFromJSON(json: any): GetBuyerVaultMarketPredictionBoardResponse {
  return GetBuyerVaultMarketPredictionBoardResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionBoardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'rows': ((json['rows'] as Array<any>).map(GetBuyerVaultMarketPredictionBoardResponseRowsFromJSON)),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketPredictionBoardResponseToJSON(value?: GetBuyerVaultMarketPredictionBoardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'rows': ((value.rows as Array<any>).map(GetBuyerVaultMarketPredictionBoardResponseRowsToJSON)),
    'note': value.note,
  };
}

