import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleInvoiceCreditNoteResponseDataInvoice {
  creditNotes: Array<{ [key: string]: any; }>;
  writeOffs: Array<{ [key: string]: any; }>;
  lateFees: Array<{ [key: string]: any; }>;
  payments: Array<{ [key: string]: any; }>;
  buyerEmail?: string | null;
  buyerName?: string | null;
  notes?: string | null;
  lines: Array<{ [key: string]: any; }>;
  id: string;
  kind: string;
  invoiceNumber: string;
  status: string;
  buyerUserId: string;
  sellerUserId: string;
  orderId?: string | null;
  poReference?: string | null;
  netDays?: number | null;
  subtotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  amountPaidCents: number;
  /**
   * W5: the rest of the ledger (credit notes, write-off, late fee, early-pay discount).
   */
  creditedCents: number;
  writtenOffCents: number;
  lateFeeCents: number;
  earlyPayDiscountCents: number;
  balanceDueCents: number;
  platformFeeCents: number;
  platformDueStatus?: string | null;
  paidMethod?: string | null;
  paidReference?: string | null;
  dueAt?: Date | null;
  paidAt?: Date | null;
  sentAt?: Date | null;
  reminderCount: number;
  createdAt: Date;
}

export function CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponseDataInvoice {
  return CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceCreditNoteResponseDataInvoiceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponseDataInvoice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditNotes': json['creditNotes'],
    'writeOffs': json['writeOffs'],
    'lateFees': json['lateFees'],
    'payments': json['payments'],
    'buyerEmail': !exists(json, 'buyerEmail') ? undefined : json['buyerEmail'],
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'lines': json['lines'],
    'id': json['id'],
    'kind': json['kind'],
    'invoiceNumber': json['invoiceNumber'],
    'status': json['status'],
    'buyerUserId': json['buyerUserId'],
    'sellerUserId': json['sellerUserId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'poReference': !exists(json, 'poReference') ? undefined : json['poReference'],
    'netDays': !exists(json, 'netDays') ? undefined : json['netDays'],
    'subtotalCents': json['subtotalCents'],
    'shippingCents': json['shippingCents'],
    'taxCents': json['taxCents'],
    'totalCents': json['totalCents'],
    'amountPaidCents': json['amountPaidCents'],
    'creditedCents': json['creditedCents'],
    'writtenOffCents': json['writtenOffCents'],
    'lateFeeCents': json['lateFeeCents'],
    'earlyPayDiscountCents': json['earlyPayDiscountCents'],
    'balanceDueCents': json['balanceDueCents'],
    'platformFeeCents': json['platformFeeCents'],
    'platformDueStatus': !exists(json, 'platformDueStatus') ? undefined : json['platformDueStatus'],
    'paidMethod': !exists(json, 'paidMethod') ? undefined : json['paidMethod'],
    'paidReference': !exists(json, 'paidReference') ? undefined : json['paidReference'],
    'dueAt': !exists(json, 'dueAt') ? undefined : (json['dueAt'] === null ? null : new Date(json['dueAt'])),
    'paidAt': !exists(json, 'paidAt') ? undefined : (json['paidAt'] === null ? null : new Date(json['paidAt'])),
    'sentAt': !exists(json, 'sentAt') ? undefined : (json['sentAt'] === null ? null : new Date(json['sentAt'])),
    'reminderCount': json['reminderCount'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CreateWholesaleInvoiceCreditNoteResponseDataInvoiceToJSON(value?: CreateWholesaleInvoiceCreditNoteResponseDataInvoice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditNotes': value.creditNotes,
    'writeOffs': value.writeOffs,
    'lateFees': value.lateFees,
    'payments': value.payments,
    'buyerEmail': value.buyerEmail,
    'buyerName': value.buyerName,
    'notes': value.notes,
    'lines': value.lines,
    'id': value.id,
    'kind': value.kind,
    'invoiceNumber': value.invoiceNumber,
    'status': value.status,
    'buyerUserId': value.buyerUserId,
    'sellerUserId': value.sellerUserId,
    'orderId': value.orderId,
    'poReference': value.poReference,
    'netDays': value.netDays,
    'subtotalCents': value.subtotalCents,
    'shippingCents': value.shippingCents,
    'taxCents': value.taxCents,
    'totalCents': value.totalCents,
    'amountPaidCents': value.amountPaidCents,
    'creditedCents': value.creditedCents,
    'writtenOffCents': value.writtenOffCents,
    'lateFeeCents': value.lateFeeCents,
    'earlyPayDiscountCents': value.earlyPayDiscountCents,
    'balanceDueCents': value.balanceDueCents,
    'platformFeeCents': value.platformFeeCents,
    'platformDueStatus': value.platformDueStatus,
    'paidMethod': value.paidMethod,
    'paidReference': value.paidReference,
    'dueAt': value.dueAt === undefined ? undefined : (value.dueAt === null ? null : value.dueAt.toISOString()),
    'paidAt': value.paidAt === undefined ? undefined : (value.paidAt === null ? null : value.paidAt.toISOString()),
    'sentAt': value.sentAt === undefined ? undefined : (value.sentAt === null ? null : value.sentAt.toISOString()),
    'reminderCount': value.reminderCount,
    'createdAt': (value.createdAt.toISOString()),
  };
}

