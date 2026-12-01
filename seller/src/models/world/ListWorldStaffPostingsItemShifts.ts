import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldStaffPostingsItemShifts {
  id: string;
  startsAt: string;
  endsAt: string;
  slots: number;
  filled: number;
  status: string;
  workers: Array<{ [key: string]: any; }>;
}

export function ListWorldStaffPostingsItemShiftsFromJSON(json: any): ListWorldStaffPostingsItemShifts {
  return ListWorldStaffPostingsItemShiftsFromJSONTyped(json, false);
}

export function ListWorldStaffPostingsItemShiftsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPostingsItemShifts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'slots': json['slots'],
    'filled': json['filled'],
    'status': json['status'],
    'workers': json['workers'],
  };
}

export function ListWorldStaffPostingsItemShiftsToJSON(value?: ListWorldStaffPostingsItemShifts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'slots': value.slots,
    'filled': value.filled,
    'status': value.status,
    'workers': value.workers,
  };
}

