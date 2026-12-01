import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkMineResponseDataShiftsShift {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
}

export function GetWorldWorkMineResponseDataShiftsShiftFromJSON(json: any): GetWorldWorkMineResponseDataShiftsShift {
  return GetWorldWorkMineResponseDataShiftsShiftFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataShiftsShiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataShiftsShift {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
  };
}

export function GetWorldWorkMineResponseDataShiftsShiftToJSON(value?: GetWorldWorkMineResponseDataShiftsShift | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

