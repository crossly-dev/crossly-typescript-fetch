import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
  number?: string | null;
  id: string;
  createdAt: Date;
  kind: string;
  invoiceId: string;
  note?: string | null;
  createdByUserId?: string | null;
  sellerUserId: string;
  amountCents: number;
  buyerUserId: string;
  reason?: string | null;
}

export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
  return CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': !exists(json, 'number') ? undefined : json['number'],
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'kind': json['kind'],
    'invoiceId': json['invoiceId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdByUserId': !exists(json, 'createdByUserId') ? undefined : json['createdByUserId'],
    'sellerUserId': json['sellerUserId'],
    'amountCents': json['amountCents'],
    'buyerUserId': json['buyerUserId'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteToJSON(value?: CreateWholesaleInvoiceCreditNoteResponseDataCreditNote | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'kind': value.kind,
    'invoiceId': value.invoiceId,
    'note': value.note,
    'createdByUserId': value.createdByUserId,
    'sellerUserId': value.sellerUserId,
    'amountCents': value.amountCents,
    'buyerUserId': value.buyerUserId,
    'reason': value.reason,
  };
}

