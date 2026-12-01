import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionBoardResponseRows,
  GetVaultMarketPredictionBoardResponseRowsFromJSON,
  GetVaultMarketPredictionBoardResponseRowsFromJSONTyped,
  GetVaultMarketPredictionBoardResponseRowsToJSON,
} from './GetVaultMarketPredictionBoardResponseRows.ts';

export interface GetVaultMarketPredictionBoardResponse {
  asOf: string;
  rows: Array<GetVaultMarketPredictionBoardResponseRows>;
  note: string;
}

export function GetVaultMarketPredictionBoardResponseFromJSON(json: any): GetVaultMarketPredictionBoardResponse {
  return GetVaultMarketPredictionBoardResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionBoardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'rows': ((json['rows'] as Array<any>).map(GetVaultMarketPredictionBoardResponseRowsFromJSON)),
    'note': json['note'],
  };
}

export function GetVaultMarketPredictionBoardResponseToJSON(value?: GetVaultMarketPredictionBoardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'rows': ((value.rows as Array<any>).map(GetVaultMarketPredictionBoardResponseRowsToJSON)),
    'note': value.note,
  };
}

