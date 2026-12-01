import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleInvoiceMarkPaidRequest {
  method: CreateWholesaleInvoiceMarkPaidRequestMethodEnum;
  reference?: string;
  /**
   * Omitted = the whole remaining balance.
   */
  amountCents?: number;
}

export enum CreateWholesaleInvoiceMarkPaidRequestMethodEnum {
  Check = 'check',
  Other = 'other',
  Card = 'card',
  Ach = 'ach',
  Wire = 'wire'
}

export function CreateWholesaleInvoiceMarkPaidRequestFromJSON(json: any): CreateWholesaleInvoiceMarkPaidRequest {
  return CreateWholesaleInvoiceMarkPaidRequestFromJSONTyped(json, false);
}

export function CreateWholesaleInvoiceMarkPaidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceMarkPaidRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'method': json['method'],
    'reference': !exists(json, 'reference') ? undefined : json['reference'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function CreateWholesaleInvoiceMarkPaidRequestToJSON(value?: CreateWholesaleInvoiceMarkPaidRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'method': value.method,
    'reference': value.reference,
    'amountCents': value.amountCents,
  };
}

