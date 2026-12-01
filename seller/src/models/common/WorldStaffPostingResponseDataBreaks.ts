import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataBreaks {
  everyMinutes: number;
  minutes: number;
  paid: boolean;
}

export function WorldStaffPostingResponseDataBreaksFromJSON(json: any): WorldStaffPostingResponseDataBreaks {
  return WorldStaffPostingResponseDataBreaksFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataBreaksFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataBreaks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'everyMinutes': json['everyMinutes'],
    'minutes': json['minutes'],
    'paid': json['paid'],
  };
}

export function WorldStaffPostingResponseDataBreaksToJSON(value?: WorldStaffPostingResponseDataBreaks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'everyMinutes': value.everyMinutes,
    'minutes': value.minutes,
    'paid': value.paid,
  };
}

