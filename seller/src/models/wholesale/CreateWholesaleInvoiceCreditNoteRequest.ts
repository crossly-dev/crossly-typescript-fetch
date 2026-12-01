import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleInvoiceCreditNoteRequest {
  amountCents: number;
  reason: CreateWholesaleInvoiceCreditNoteRequestReasonEnum;
  note?: string;
}

export enum CreateWholesaleInvoiceCreditNoteRequestReasonEnum {
  Other = 'other',
  Returned = 'returned',
  Damaged = 'damaged',
  Goodwill = 'goodwill',
  ShortShipment = 'short_shipment',
  PricingError = 'pricing_error'
}

export function CreateWholesaleInvoiceCreditNoteRequestFromJSON(json: any): CreateWholesaleInvoiceCreditNoteRequest {
  return CreateWholesaleInvoiceCreditNoteRequestFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceCreditNoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'reason': json['reason'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateWholesaleInvoiceCreditNoteRequestToJSON(value?: CreateWholesaleInvoiceCreditNoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'reason': value.reason,
    'note': value.note,
  };
}

