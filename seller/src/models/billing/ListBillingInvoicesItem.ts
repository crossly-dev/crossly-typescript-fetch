import { exists, mapValues } from '../../runtime.ts';
export interface ListBillingInvoicesItem {
  id: string;
  number?: string | null;
  status: string;
  amountCents: number;
  currency: string;
  /**
   * ISO 8601.
   */
  created: string;
  hostedUrl?: string | null;
  pdfUrl?: string | null;
}

export function ListBillingInvoicesItemFromJSON(json: any): ListBillingInvoicesItem {
  return ListBillingInvoicesItemFromJSONTyped(json, false);
}

export function ListBillingInvoicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingInvoicesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'number': !exists(json, 'number') ? undefined : json['number'],
    'status': json['status'],
    'amountCents': json['amountCents'],
    'currency': json['currency'],
    'created': json['created'],
    'hostedUrl': !exists(json, 'hostedUrl') ? undefined : json['hostedUrl'],
    'pdfUrl': !exists(json, 'pdfUrl') ? undefined : json['pdfUrl'],
  };
}

export function ListBillingInvoicesItemToJSON(value?: ListBillingInvoicesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'number': value.number,
    'status': value.status,
    'amountCents': value.amountCents,
    'currency': value.currency,
    'created': value.created,
    'hostedUrl': value.hostedUrl,
    'pdfUrl': value.pdfUrl,
  };
}

