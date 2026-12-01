import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookTransactionResponseData,
  GetBookTransactionResponseDataFromJSON,
  GetBookTransactionResponseDataFromJSONTyped,
  GetBookTransactionResponseDataToJSON,
} from './GetBookTransactionResponseData.ts';

export interface GetBookTransactionResponse {
  data: GetBookTransactionResponseData;
}

export function GetBookTransactionResponseFromJSON(json: any): GetBookTransactionResponse {
  return GetBookTransactionResponseFromJSONTyped(json, false);
}

export function GetBookTransactionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTransactionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookTransactionResponseDataFromJSON(json['data']),
  };
}

export function GetBookTransactionResponseToJSON(value?: GetBookTransactionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookTransactionResponseDataToJSON(value.data),
  };
}

