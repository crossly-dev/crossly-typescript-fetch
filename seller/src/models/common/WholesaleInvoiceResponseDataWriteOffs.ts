import { exists, mapValues } from '../../runtime.ts';
export interface WholesaleInvoiceResponseDataWriteOffs {
  id: string;
  amountCents: number;
  note?: string | null;
  createdAt: Date;
}

export function WholesaleInvoiceResponseDataWriteOffsFromJSON(json: any): WholesaleInvoiceResponseDataWriteOffs {
  return WholesaleInvoiceResponseDataWriteOffsFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseDataWriteOffsFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataWriteOffs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function WholesaleInvoiceResponseDataWriteOffsToJSON(value?: WholesaleInvoiceResponseDataWriteOffs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'note': value.note,
    'createdAt': (value.createdAt.toISOString()),
  };
}

