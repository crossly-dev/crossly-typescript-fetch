import { exists, mapValues } from '../../runtime.ts';
export interface CreateBookExpenseImportResponseDataSummary {
  total: number;
  valid: number;
  invalid: number;
  duplicates: number;
  toImport: number;
}

export function CreateBookExpenseImportResponseDataSummaryFromJSON(json: any): CreateBookExpenseImportResponseDataSummary {
  return CreateBookExpenseImportResponseDataSummaryFromJSONTyped(json, false);
}

export function CreateBookExpenseImportResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponseDataSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'valid': json['valid'],
    'invalid': json['invalid'],
    'duplicates': json['duplicates'],
    'toImport': json['toImport'],
  };
}

export function CreateBookExpenseImportResponseDataSummaryToJSON(value?: CreateBookExpenseImportResponseDataSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'valid': value.valid,
    'invalid': value.invalid,
    'duplicates': value.duplicates,
    'toImport': value.toImport,
  };
}

