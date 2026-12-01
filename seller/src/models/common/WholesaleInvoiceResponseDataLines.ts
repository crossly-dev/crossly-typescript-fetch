import { exists, mapValues } from '../../runtime.ts';
export interface WholesaleInvoiceResponseDataLines {
  title?: string | null;
  quantity: number;
  unitPriceCents?: number | null;
  platformListingId?: string | null;
}

export function WholesaleInvoiceResponseDataLinesFromJSON(json: any): WholesaleInvoiceResponseDataLines {
  return WholesaleInvoiceResponseDataLinesFromJSONTyped(json, false);
}

export function WholesaleInvoiceResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'quantity': json['quantity'],
    'unitPriceCents': !exists(json, 'unitPriceCents') ? undefined : json['unitPriceCents'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
  };
}

export function WholesaleInvoiceResponseDataLinesToJSON(value?: WholesaleInvoiceResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'quantity': value.quantity,
    'unitPriceCents': value.unitPriceCents,
    'platformListingId': value.platformListingId,
  };
}

