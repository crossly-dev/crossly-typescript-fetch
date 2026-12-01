import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldDiscoverRowResponseDataRows,
  GetWorldDiscoverRowResponseDataRowsFromJSON,
  GetWorldDiscoverRowResponseDataRowsFromJSONTyped,
  GetWorldDiscoverRowResponseDataRowsToJSON,
} from './GetWorldDiscoverRowResponseDataRows.ts';

export interface GetWorldDiscoverRowResponseData {
  weights: string;
  generatedAt: string;
  rows: Array<GetWorldDiscoverRowResponseDataRows>;
}

export function GetWorldDiscoverRowResponseDataFromJSON(json: any): GetWorldDiscoverRowResponseData {
  return GetWorldDiscoverRowResponseDataFromJSONTyped(json, false);
}

export function GetWorldDiscoverRowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDiscoverRowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weights': json['weights'],
    'generatedAt': json['generatedAt'],
    'rows': ((json['rows'] as Array<any>).map(GetWorldDiscoverRowResponseDataRowsFromJSON)),
  };
}

export function GetWorldDiscoverRowResponseDataToJSON(value?: GetWorldDiscoverRowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weights': value.weights,
    'generatedAt': value.generatedAt,
    'rows': ((value.rows as Array<any>).map(GetWorldDiscoverRowResponseDataRowsToJSON)),
  };
}

