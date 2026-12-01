import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBookExpenseResponseDataPossibleDuplicateOf,
  CreateBookExpenseResponseDataPossibleDuplicateOfFromJSON,
  CreateBookExpenseResponseDataPossibleDuplicateOfFromJSONTyped,
  CreateBookExpenseResponseDataPossibleDuplicateOfToJSON,
} from './CreateBookExpenseResponseDataPossibleDuplicateOf.ts';

export interface CreateBookExpenseResponseData {
  id: string;
  date: string;
  amountCents: number;
  category: string;
  categoryLabel: string;
  scheduleCLine: string;
  vendor?: string | null;
  description?: string | null;
  receiptUrl?: string | null;
  recurring?: CreateBookExpenseResponseDataRecurringEnum;
  recurringUntil?: string | null;
  source: string;
  /**
   * The charge it came from (a billing charge, an interest movement, a grading order); null for manual rows.
   */
  sourceRef?: string | null;
  /**
   * Where it came from in words ("Crossly ads", "Entered by you").
   */
  sourceLabel: string;
  /**
   * Posted by Crossly for its own charge (audit4 D4): read-only, shown with a Crossly badge.
   */
  crossly: boolean;
  possibleDuplicateOf?: CreateBookExpenseResponseDataPossibleDuplicateOf | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  /**
   * In a listed window: how many times it occurs there and what that totals.
   */
  occurrences?: number | null;
  amountInRangeCents?: number | null;
}

export enum CreateBookExpenseResponseDataRecurringEnum {
  Monthly = 'monthly',
  Yearly = 'yearly'
}

export function CreateBookExpenseResponseDataFromJSON(json: any): CreateBookExpenseResponseData {
  return CreateBookExpenseResponseDataFromJSONTyped(json, false);
}

export function CreateBookExpenseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'date': json['date'],
    'amountCents': json['amountCents'],
    'category': json['category'],
    'categoryLabel': json['categoryLabel'],
    'scheduleCLine': json['scheduleCLine'],
    'vendor': !exists(json, 'vendor') ? undefined : json['vendor'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'receiptUrl': !exists(json, 'receiptUrl') ? undefined : json['receiptUrl'],
    'recurring': !exists(json, 'recurring') ? undefined : json['recurring'],
    'recurringUntil': !exists(json, 'recurringUntil') ? undefined : json['recurringUntil'],
    'source': json['source'],
    'sourceRef': !exists(json, 'sourceRef') ? undefined : json['sourceRef'],
    'sourceLabel': json['sourceLabel'],
    'crossly': json['crossly'],
    'possibleDuplicateOf': !exists(json, 'possibleDuplicateOf') ? undefined : CreateBookExpenseResponseDataPossibleDuplicateOfFromJSON(json['possibleDuplicateOf']),
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'occurrences': !exists(json, 'occurrences') ? undefined : json['occurrences'],
    'amountInRangeCents': !exists(json, 'amountInRangeCents') ? undefined : json['amountInRangeCents'],
  };
}

export function CreateBookExpenseResponseDataToJSON(value?: CreateBookExpenseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'date': value.date,
    'amountCents': value.amountCents,
    'category': value.category,
    'categoryLabel': value.categoryLabel,
    'scheduleCLine': value.scheduleCLine,
    'vendor': value.vendor,
    'description': value.description,
    'receiptUrl': value.receiptUrl,
    'recurring': value.recurring,
    'recurringUntil': value.recurringUntil,
    'source': value.source,
    'sourceRef': value.sourceRef,
    'sourceLabel': value.sourceLabel,
    'crossly': value.crossly,
    'possibleDuplicateOf': CreateBookExpenseResponseDataPossibleDuplicateOfToJSON(value.possibleDuplicateOf),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'occurrences': value.occurrences,
    'amountInRangeCents': value.amountInRangeCents,
  };
}

