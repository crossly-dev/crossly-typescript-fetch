import { exists, mapValues } from '../../runtime.ts';
export interface CreateBookExpenseImportResponseDataRows {
  /**
   * The CSV line the row starts on (the header is line 1).
   */
  line: number;
  date?: string | null;
  amountCents?: number | null;
  category?: string | null;
  vendor?: string | null;
  note?: string | null;
  errors: Array<string>;
  /**
   * existing = the books already have this date + amount + vendor; file = an earlier row of this CSV does.
   */
  duplicate?: CreateBookExpenseImportResponseDataRowsDuplicateEnum;
}

export enum CreateBookExpenseImportResponseDataRowsDuplicateEnum {
  File = 'file',
  Existing = 'existing'
}

export function CreateBookExpenseImportResponseDataRowsFromJSON(json: any): CreateBookExpenseImportResponseDataRows {
  return CreateBookExpenseImportResponseDataRowsFromJSONTyped(json, false);
}

export function CreateBookExpenseImportResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'date': !exists(json, 'date') ? undefined : json['date'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'vendor': !exists(json, 'vendor') ? undefined : json['vendor'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'errors': json['errors'],
    'duplicate': !exists(json, 'duplicate') ? undefined : json['duplicate'],
  };
}

export function CreateBookExpenseImportResponseDataRowsToJSON(value?: CreateBookExpenseImportResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'date': value.date,
    'amountCents': value.amountCents,
    'category': value.category,
    'vendor': value.vendor,
    'note': value.note,
    'errors': value.errors,
    'duplicate': value.duplicate,
  };
}

