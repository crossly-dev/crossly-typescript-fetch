import { exists, mapValues } from '../../runtime.ts';
import {
  OpenClose,
  OpenCloseFromJSON,
  OpenCloseFromJSONTyped,
  OpenCloseToJSON,
} from '../common/OpenClose.ts';

export interface UpdateWorldAttendantRequestHoursDays {
  _0: OpenClose;
  _1: OpenClose;
  _2: OpenClose;
  _3: OpenClose;
  _4: OpenClose;
  _5: OpenClose;
  _6: OpenClose;
}

export function UpdateWorldAttendantRequestHoursDaysFromJSON(json: any): UpdateWorldAttendantRequestHoursDays {
  return UpdateWorldAttendantRequestHoursDaysFromJSONTyped(json, false);
}

export function UpdateWorldAttendantRequestHoursDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestHoursDays {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_0': OpenCloseFromJSON(json['0']),
    '_1': OpenCloseFromJSON(json['1']),
    '_2': OpenCloseFromJSON(json['2']),
    '_3': OpenCloseFromJSON(json['3']),
    '_4': OpenCloseFromJSON(json['4']),
    '_5': OpenCloseFromJSON(json['5']),
    '_6': OpenCloseFromJSON(json['6']),
  };
}

export function UpdateWorldAttendantRequestHoursDaysToJSON(value?: UpdateWorldAttendantRequestHoursDays | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '0': OpenCloseToJSON(value._0),
    '1': OpenCloseToJSON(value._1),
    '2': OpenCloseToJSON(value._2),
    '3': OpenCloseToJSON(value._3),
    '4': OpenCloseToJSON(value._4),
    '5': OpenCloseToJSON(value._5),
    '6': OpenCloseToJSON(value._6),
  };
}

