import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBookExpenseRequest {
  date?: string;
  amountCents?: number;
  category?: string;
  vendor?: string | null;
  description?: string | null;
  receiptUrl?: string | null;
  recurring?: UpdateBookExpenseRequestRecurringEnum;
  recurringUntil?: string | null;
}

export enum UpdateBookExpenseRequestRecurringEnum {
  Monthly = 'monthly',
  Yearly = 'yearly'
}

export function UpdateBookExpenseRequestFromJSON(json: any): UpdateBookExpenseRequest {
  return UpdateBookExpenseRequestFromJSONTyped(json, false);
}

export function UpdateBookExpenseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBookExpenseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': !exists(json, 'date') ? undefined : json['date'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'vendor': !exists(json, 'vendor') ? undefined : json['vendor'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'receiptUrl': !exists(json, 'receiptUrl') ? undefined : json['receiptUrl'],
    'recurring': !exists(json, 'recurring') ? undefined : json['recurring'],
    'recurringUntil': !exists(json, 'recurringUntil') ? undefined : json['recurringUntil'],
  };
}

export function UpdateBookExpenseRequestToJSON(value?: UpdateBookExpenseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'amountCents': value.amountCents,
    'category': value.category,
    'vendor': value.vendor,
    'description': value.description,
    'receiptUrl': value.receiptUrl,
    'recurring': value.recurring,
    'recurringUntil': value.recurringUntil,
  };
}

