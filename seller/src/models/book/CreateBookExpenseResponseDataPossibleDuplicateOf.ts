import { exists, mapValues } from '../../runtime.ts';
/**
 * On a new manual expense: a Crossly-posted row it may duplicate (same amount within 3 days).
 */
export interface CreateBookExpenseResponseDataPossibleDuplicateOf {
  id: string;
  date: string;
  sourceLabel: string;
  description?: string | null;
}

export function CreateBookExpenseResponseDataPossibleDuplicateOfFromJSON(json: any): CreateBookExpenseResponseDataPossibleDuplicateOf {
  return CreateBookExpenseResponseDataPossibleDuplicateOfFromJSONTyped(json, false);
}

export function CreateBookExpenseResponseDataPossibleDuplicateOfFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseResponseDataPossibleDuplicateOf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'date': json['date'],
    'sourceLabel': json['sourceLabel'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function CreateBookExpenseResponseDataPossibleDuplicateOfToJSON(value?: CreateBookExpenseResponseDataPossibleDuplicateOf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'date': value.date,
    'sourceLabel': value.sourceLabel,
    'description': value.description,
  };
}

