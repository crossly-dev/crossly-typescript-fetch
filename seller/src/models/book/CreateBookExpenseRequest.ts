import { exists, mapValues } from '../../runtime.ts';
export interface CreateBookExpenseRequest {
  date: string;
  amountCents: number;
  category: string;
  vendor?: string | null;
  description?: string | null;
  receiptUrl?: string | null;
  recurring?: CreateBookExpenseRequestRecurringEnum;
  recurringUntil?: string | null;
}

export enum CreateBookExpenseRequestRecurringEnum {
  Monthly = 'monthly',
  Yearly = 'yearly'
}

export function CreateBookExpenseRequestFromJSON(json: any): CreateBookExpenseRequest {
  return CreateBookExpenseRequestFromJSONTyped(json, false);
}

export function CreateBookExpenseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'amountCents': json['amountCents'],
    'category': json['category'],
    'vendor': !exists(json, 'vendor') ? undefined : json['vendor'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'receiptUrl': !exists(json, 'receiptUrl') ? undefined : json['receiptUrl'],
    'recurring': !exists(json, 'recurring') ? undefined : json['recurring'],
    'recurringUntil': !exists(json, 'recurringUntil') ? undefined : json['recurringUntil'],
  };
}

export function CreateBookExpenseRequestToJSON(value?: CreateBookExpenseRequest | null): any {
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

