import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleRequestsItemAnswers {
  id: string;
  label: string;
  value: string;
}

export function ListWholesaleRequestsItemAnswersFromJSON(json: any): ListWholesaleRequestsItemAnswers {
  return ListWholesaleRequestsItemAnswersFromJSONTyped(json, false);
}

export function ListWholesaleRequestsItemAnswersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleRequestsItemAnswers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'value': json['value'],
  };
}

export function ListWholesaleRequestsItemAnswersToJSON(value?: ListWholesaleRequestsItemAnswers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'value': value.value,
  };
}

