import { exists, mapValues } from '../../runtime.ts';
export interface ListLayawaysItemSchedule {
  dueAt: string;
  cents: number;
  paid: boolean;
}

export function ListLayawaysItemScheduleFromJSON(json: any): ListLayawaysItemSchedule {
  return ListLayawaysItemScheduleFromJSONTyped(json, false);
}

export function ListLayawaysItemScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLayawaysItemSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dueAt': json['dueAt'],
    'cents': json['cents'],
    'paid': json['paid'],
  };
}

export function ListLayawaysItemScheduleToJSON(value?: ListLayawaysItemSchedule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dueAt': value.dueAt,
    'cents': value.cents,
    'paid': value.paid,
  };
}

