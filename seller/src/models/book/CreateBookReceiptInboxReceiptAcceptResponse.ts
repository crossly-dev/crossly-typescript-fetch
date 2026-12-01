import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookReceiptInboxReceiptAcceptResponseData,
  CreateBookReceiptInboxReceiptAcceptResponseDataFromJSON,
  CreateBookReceiptInboxReceiptAcceptResponseDataFromJSONTyped,
  CreateBookReceiptInboxReceiptAcceptResponseDataToJSON,
} from './CreateBookReceiptInboxReceiptAcceptResponseData.ts';

export interface CreateBookReceiptInboxReceiptAcceptResponse {
  data: CreateBookReceiptInboxReceiptAcceptResponseData;
}

export function CreateBookReceiptInboxReceiptAcceptResponseFromJSON(json: any): CreateBookReceiptInboxReceiptAcceptResponse {
  return CreateBookReceiptInboxReceiptAcceptResponseFromJSONTyped(json, false);
}

export function CreateBookReceiptInboxReceiptAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookReceiptInboxReceiptAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBookReceiptInboxReceiptAcceptResponseDataFromJSON(json['data']),
  };
}

export function CreateBookReceiptInboxReceiptAcceptResponseToJSON(value?: CreateBookReceiptInboxReceiptAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBookReceiptInboxReceiptAcceptResponseDataToJSON(value.data),
  };
}

