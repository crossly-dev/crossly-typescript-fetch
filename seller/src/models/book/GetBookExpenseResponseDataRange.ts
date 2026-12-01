import { exists, mapValues } from '../../runtime.ts';
export interface GetBookExpenseResponseDataRange {
  from: string;
  to: string;
  tz: string;
}

export function GetBookExpenseResponseDataRangeFromJSON(json: any): GetBookExpenseResponseDataRange {
  return GetBookExpenseResponseDataRangeFromJSONTyped(json, false);
}

export function GetBookExpenseResponseDataRangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponseDataRange {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'tz': json['tz'],
  };
}

export function GetBookExpenseResponseDataRangeToJSON(value?: GetBookExpenseResponseDataRange | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'tz': value.tz,
  };
}

