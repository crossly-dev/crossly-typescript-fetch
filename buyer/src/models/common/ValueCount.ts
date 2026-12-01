import { exists, mapValues } from '../../runtime.ts';
export interface ValueCount {
  value?: string | null;
  count: number;
}

export function ValueCountFromJSON(json: any): ValueCount {
  return ValueCountFromJSONTyped(json, false);
}

export function ValueCountFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueCount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'count': json['count'],
  };
}

export function ValueCountToJSON(value?: ValueCount | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'count': value.count,
  };
}

