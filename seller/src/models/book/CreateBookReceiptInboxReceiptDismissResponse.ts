import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookReceiptInboxReceiptAcceptResponseDataReceipt,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSONTyped,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON,
} from './CreateBookReceiptInboxReceiptAcceptResponseDataReceipt.ts';

export interface CreateBookReceiptInboxReceiptDismissResponse {
  data: CreateBookReceiptInboxReceiptAcceptResponseDataReceipt;
}

export function CreateBookReceiptInboxReceiptDismissResponseFromJSON(json: any): CreateBookReceiptInboxReceiptDismissResponse {
  return CreateBookReceiptInboxReceiptDismissResponseFromJSONTyped(json, false);
}

export function CreateBookReceiptInboxReceiptDismissResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookReceiptInboxReceiptDismissResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON(json['data']),
  };
}

export function CreateBookReceiptInboxReceiptDismissResponseToJSON(value?: CreateBookReceiptInboxReceiptDismissResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON(value.data),
  };
}

