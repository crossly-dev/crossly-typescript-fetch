import { exists, mapValues } from '../../runtime.ts';
import {
  GetCosmEmployeeFeeQuoteResponseData,
  GetCosmEmployeeFeeQuoteResponseDataFromJSON,
  GetCosmEmployeeFeeQuoteResponseDataFromJSONTyped,
  GetCosmEmployeeFeeQuoteResponseDataToJSON,
} from './GetCosmEmployeeFeeQuoteResponseData.ts';

export interface GetCosmEmployeeFeeQuoteResponse {
  data: GetCosmEmployeeFeeQuoteResponseData;
}

export function GetCosmEmployeeFeeQuoteResponseFromJSON(json: any): GetCosmEmployeeFeeQuoteResponse {
  return GetCosmEmployeeFeeQuoteResponseFromJSONTyped(json, false);
}

export function GetCosmEmployeeFeeQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmEmployeeFeeQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCosmEmployeeFeeQuoteResponseDataFromJSON(json['data']),
  };
}

export function GetCosmEmployeeFeeQuoteResponseToJSON(value?: GetCosmEmployeeFeeQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCosmEmployeeFeeQuoteResponseDataToJSON(value.data),
  };
}

