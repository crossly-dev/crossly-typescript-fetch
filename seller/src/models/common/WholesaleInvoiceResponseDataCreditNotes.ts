import { exists, mapValues } from '../../runtime.ts';
export interface WholesaleInvoiceResponseDataCreditNotes {
  id: string;
  number?: string | null;
  amountCents: number;
  reason?: string | null;
  note?: string | null;
  createdAt: Date;
}

export function WholesaleInvoiceResponseDataCreditNotesFromJSON(json: any): WholesaleInvoiceResponseDataCreditNotes {
  return WholesaleInvoiceResponseDataCreditNotesFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseDataCreditNotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataCreditNotes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'number': !exists(json, 'number') ? undefined : json['number'],
    'amountCents': json['amountCents'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function WholesaleInvoiceResponseDataCreditNotesToJSON(value?: WholesaleInvoiceResponseDataCreditNotes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'number': value.number,
    'amountCents': value.amountCents,
    'reason': value.reason,
    'note': value.note,
    'createdAt': (value.createdAt.toISOString()),
  };
}

