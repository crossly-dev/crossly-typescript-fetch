import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldWorkMineResponseDataOpenJobsNextShift {
  startsAt: string;
  endsAt: string;
}

export function GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSON(json: any): GetWorldWorkMineResponseDataOpenJobsNextShift {
  return GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataOpenJobsNextShiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataOpenJobsNextShift {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
  };
}

export function GetWorldWorkMineResponseDataOpenJobsNextShiftToJSON(value?: GetWorldWorkMineResponseDataOpenJobsNextShift | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

