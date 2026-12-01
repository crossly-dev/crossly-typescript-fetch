import { exists, mapValues } from '../../runtime.ts';
export interface WholesaleInvoiceResponseDataPayments {
  id: string;
  amountCents: number;
  method: string;
  reference?: string | null;
  earlyPayDiscountCents: number;
  recordedBy: string;
  createdAt: Date;
}

export function WholesaleInvoiceResponseDataPaymentsFromJSON(json: any): WholesaleInvoiceResponseDataPayments {
  return WholesaleInvoiceResponseDataPaymentsFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseDataPaymentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataPayments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'method': json['method'],
    'reference': !exists(json, 'reference') ? undefined : json['reference'],
    'earlyPayDiscountCents': json['earlyPayDiscountCents'],
    'recordedBy': json['recordedBy'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function WholesaleInvoiceResponseDataPaymentsToJSON(value?: WholesaleInvoiceResponseDataPayments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'method': value.method,
    'reference': value.reference,
    'earlyPayDiscountCents': value.earlyPayDiscountCents,
    'recordedBy': value.recordedBy,
    'createdAt': (value.createdAt.toISOString()),
  };
}

