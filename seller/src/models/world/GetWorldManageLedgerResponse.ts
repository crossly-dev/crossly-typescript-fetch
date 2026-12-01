import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageLedgerResponseData,
  GetWorldManageLedgerResponseDataFromJSON,
  GetWorldManageLedgerResponseDataFromJSONTyped,
  GetWorldManageLedgerResponseDataToJSON,
} from './GetWorldManageLedgerResponseData.ts';

export interface GetWorldManageLedgerResponse {
  data: GetWorldManageLedgerResponseData;
}

export function GetWorldManageLedgerResponseFromJSON(json: any): GetWorldManageLedgerResponse {
  return GetWorldManageLedgerResponseFromJSONTyped(json, false);
}

export function GetWorldManageLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageLedgerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldManageLedgerResponseDataFromJSON(json['data']),
  };
}

export function GetWorldManageLedgerResponseToJSON(value?: GetWorldManageLedgerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldManageLedgerResponseDataToJSON(value.data),
  };
}

