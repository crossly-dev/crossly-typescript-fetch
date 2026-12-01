import { exists, mapValues } from '../../runtime.ts';
import {
  GetBook1099kResponseDataFederal,
  GetBook1099kResponseDataFederalFromJSON,
  GetBook1099kResponseDataFederalFromJSONTyped,
  GetBook1099kResponseDataFederalToJSON,
} from './GetBook1099kResponseDataFederal.ts';
import {
  GetBook1099kResponseDataRows,
  GetBook1099kResponseDataRowsFromJSON,
  GetBook1099kResponseDataRowsFromJSONTyped,
  GetBook1099kResponseDataRowsToJSON,
} from './GetBook1099kResponseDataRows.ts';

export interface GetBook1099kResponseData {
  year: number;
  state?: string | null;
  federal: GetBook1099kResponseDataFederal;
  rows: Array<GetBook1099kResponseDataRows>;
}

export function GetBook1099kResponseDataFromJSON(json: any): GetBook1099kResponseData {
  return GetBook1099kResponseDataFromJSONTyped(json, false);
}

export function GetBook1099kResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBook1099kResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'year': json['year'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'federal': GetBook1099kResponseDataFederalFromJSON(json['federal']),
    'rows': ((json['rows'] as Array<any>).map(GetBook1099kResponseDataRowsFromJSON)),
  };
}

export function GetBook1099kResponseDataToJSON(value?: GetBook1099kResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'year': value.year,
    'state': value.state,
    'federal': GetBook1099kResponseDataFederalToJSON(value.federal),
    'rows': ((value.rows as Array<any>).map(GetBook1099kResponseDataRowsToJSON)),
  };
}

