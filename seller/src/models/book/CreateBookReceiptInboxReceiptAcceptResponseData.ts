import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookExpenseResponseData,
  CreateBookExpenseResponseDataFromJSON,
  CreateBookExpenseResponseDataFromJSONTyped,
  CreateBookExpenseResponseDataToJSON,
} from './CreateBookExpenseResponseData.ts';
import {
  CreateBookReceiptInboxReceiptAcceptResponseDataReceipt,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSONTyped,
  CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON,
} from './CreateBookReceiptInboxReceiptAcceptResponseDataReceipt.ts';

export interface CreateBookReceiptInboxReceiptAcceptResponseData {
  receipt: CreateBookReceiptInboxReceiptAcceptResponseDataReceipt;
  expense: CreateBookExpenseResponseData;
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataFromJSON(json: any): CreateBookReceiptInboxReceiptAcceptResponseData {
  return CreateBookReceiptInboxReceiptAcceptResponseDataFromJSONTyped(json, false);
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookReceiptInboxReceiptAcceptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receipt': CreateBookReceiptInboxReceiptAcceptResponseDataReceiptFromJSON(json['receipt']),
    'expense': CreateBookExpenseResponseDataFromJSON(json['expense']),
  };
}

export function CreateBookReceiptInboxReceiptAcceptResponseDataToJSON(value?: CreateBookReceiptInboxReceiptAcceptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receipt': CreateBookReceiptInboxReceiptAcceptResponseDataReceiptToJSON(value.receipt),
    'expense': CreateBookExpenseResponseDataToJSON(value.expense),
  };
}

