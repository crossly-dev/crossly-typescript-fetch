import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleInvoiceCreditNoteResponseDataCreditNote,
  CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSON,
  CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSONTyped,
  CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteToJSON,
} from './CreateWholesaleInvoiceCreditNoteResponseDataCreditNote.ts';
import {
  CreateWholesaleInvoiceCreditNoteResponseDataInvoice,
  CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSON,
  CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSONTyped,
  CreateWholesaleInvoiceCreditNoteResponseDataInvoiceToJSON,
} from './CreateWholesaleInvoiceCreditNoteResponseDataInvoice.ts';

export interface CreateWholesaleInvoiceCreditNoteResponseData {
  creditNote: CreateWholesaleInvoiceCreditNoteResponseDataCreditNote;
  invoice: CreateWholesaleInvoiceCreditNoteResponseDataInvoice;
}

export function CreateWholesaleInvoiceCreditNoteResponseDataFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponseData {
  return CreateWholesaleInvoiceCreditNoteResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceCreditNoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditNote': CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSON(json['creditNote']),
    'invoice': CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSON(json['invoice']),
  };
}

export function CreateWholesaleInvoiceCreditNoteResponseDataToJSON(value?: CreateWholesaleInvoiceCreditNoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditNote': CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteToJSON(value.creditNote),
    'invoice': CreateWholesaleInvoiceCreditNoteResponseDataInvoiceToJSON(value.invoice),
  };
}

