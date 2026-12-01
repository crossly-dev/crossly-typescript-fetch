import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleInvoiceCreditNoteResponseData,
  CreateWholesaleInvoiceCreditNoteResponseDataFromJSON,
  CreateWholesaleInvoiceCreditNoteResponseDataFromJSONTyped,
  CreateWholesaleInvoiceCreditNoteResponseDataToJSON,
} from './CreateWholesaleInvoiceCreditNoteResponseData.ts';

export interface CreateWholesaleInvoiceCreditNoteResponse {
  data: CreateWholesaleInvoiceCreditNoteResponseData;
}

export function CreateWholesaleInvoiceCreditNoteResponseFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponse {
  return CreateWholesaleInvoiceCreditNoteResponseFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceCreditNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleInvoiceCreditNoteResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleInvoiceCreditNoteResponseToJSON(value?: CreateWholesaleInvoiceCreditNoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleInvoiceCreditNoteResponseDataToJSON(value.data),
  };
}

