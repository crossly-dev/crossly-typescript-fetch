import { exists, mapValues } from '../../runtime.ts';
export interface WholesaleInvoiceResponseDataLateFees {
  id: string;
  amountCents: number;
  createdAt: Date;
}

export function WholesaleInvoiceResponseDataLateFeesFromJSON(json: any): WholesaleInvoiceResponseDataLateFees {
  return WholesaleInvoiceResponseDataLateFeesFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseDataLateFeesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataLateFees {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function WholesaleInvoiceResponseDataLateFeesToJSON(value?: WholesaleInvoiceResponseDataLateFees | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'createdAt': (value.createdAt.toISOString()),
  };
}

