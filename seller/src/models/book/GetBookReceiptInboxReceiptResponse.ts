import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookReceiptInboxReceiptResponseData,
  GetBookReceiptInboxReceiptResponseDataFromJSON,
  GetBookReceiptInboxReceiptResponseDataFromJSONTyped,
  GetBookReceiptInboxReceiptResponseDataToJSON,
} from './GetBookReceiptInboxReceiptResponseData.ts';

export interface GetBookReceiptInboxReceiptResponse {
  data: GetBookReceiptInboxReceiptResponseData;
}

export function GetBookReceiptInboxReceiptResponseFromJSON(json: any): GetBookReceiptInboxReceiptResponse {
  return GetBookReceiptInboxReceiptResponseFromJSONTyped(json, false);
}

export function GetBookReceiptInboxReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxReceiptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBookReceiptInboxReceiptResponseDataFromJSON(json['data']),
  };
}

export function GetBookReceiptInboxReceiptResponseToJSON(value?: GetBookReceiptInboxReceiptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBookReceiptInboxReceiptResponseDataToJSON(value.data),
  };
}

