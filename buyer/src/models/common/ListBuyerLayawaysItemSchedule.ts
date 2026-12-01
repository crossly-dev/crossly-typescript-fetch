import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerLayawaysItemSchedule {
  dueAt: string;
  cents: number;
  paid: boolean;
}

export function ListBuyerLayawaysItemScheduleFromJSON(json: any): ListBuyerLayawaysItemSchedule {
  return ListBuyerLayawaysItemScheduleFromJSONTyped(json, false);
}

export function ListBuyerLayawaysItemScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLayawaysItemSchedule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dueAt': json['dueAt'],
    'cents': json['cents'],
    'paid': json['paid'],
  };
}

export function ListBuyerLayawaysItemScheduleToJSON(value?: ListBuyerLayawaysItemSchedule | null): any {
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

