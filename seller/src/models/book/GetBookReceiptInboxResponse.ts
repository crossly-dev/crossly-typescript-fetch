import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookReceiptInboxResponseData,
  GetBookReceiptInboxResponseDataFromJSON,
  GetBookReceiptInboxResponseDataFromJSONTyped,
  GetBookReceiptInboxResponseDataToJSON,
} from './GetBookReceiptInboxResponseData.ts';

export interface GetBookReceiptInboxResponse {
  data: GetBookReceiptInboxResponseData;
}

export function GetBookReceiptInboxResponseFromJSON(json: any): GetBookReceiptInboxResponse {
  return GetBookReceiptInboxResponseFromJSONTyped(json, false);
}

export function GetBookReceiptInboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookReceiptInboxResponseDataFromJSON(json['data']),
  };
}

export function GetBookReceiptInboxResponseToJSON(value?: GetBookReceiptInboxResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookReceiptInboxResponseDataToJSON(value.data),
  };
}

