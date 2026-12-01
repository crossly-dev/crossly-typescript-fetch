import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAttendantHoursDays {
  _0?: { [key: string]: any; } | null;
  _1?: { [key: string]: any; } | null;
  _2?: { [key: string]: any; } | null;
  _3?: { [key: string]: any; } | null;
  _4?: { [key: string]: any; } | null;
  _5?: { [key: string]: any; } | null;
  _6?: { [key: string]: any; } | null;
}

export function GetWorldAttendantResponseDataAttendantHoursDaysFromJSON(json: any): GetWorldAttendantResponseDataAttendantHoursDays {
  return GetWorldAttendantResponseDataAttendantHoursDaysFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantHoursDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantHoursDays {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_0': !exists(json, '0') ? undefined : json['0'],
    '_1': !exists(json, '1') ? undefined : json['1'],
    '_2': !exists(json, '2') ? undefined : json['2'],
    '_3': !exists(json, '3') ? undefined : json['3'],
    '_4': !exists(json, '4') ? undefined : json['4'],
    '_5': !exists(json, '5') ? undefined : json['5'],
    '_6': !exists(json, '6') ? undefined : json['6'],
  };
}

export function GetWorldAttendantResponseDataAttendantHoursDaysToJSON(value?: GetWorldAttendantResponseDataAttendantHoursDays | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '0': value._0,
    '1': value._1,
    '2': value._2,
    '3': value._3,
    '4': value._4,
    '5': value._5,
    '6': value._6,
  };
}

