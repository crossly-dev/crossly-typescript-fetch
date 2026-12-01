import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogHistogramItem {
  at: string;
  count: number;
}

export function ListActionLogHistogramItemFromJSON(json: any): ListActionLogHistogramItem {
  return ListActionLogHistogramItemFromJSONTyped(json, false);
}

export function ListActionLogHistogramItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogHistogramItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'count': json['count'],
  };
}

export function ListActionLogHistogramItemToJSON(value?: ListActionLogHistogramItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'count': value.count,
  };
}

