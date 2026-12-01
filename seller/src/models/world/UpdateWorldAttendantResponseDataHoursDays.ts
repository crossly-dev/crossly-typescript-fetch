import { exists, mapValues } from '../../runtime.ts';
import {
  OpenClose2,
  OpenClose2FromJSON,
  OpenClose2FromJSONTyped,
  OpenClose2ToJSON,
} from '../common/OpenClose2.ts';

export interface UpdateWorldAttendantResponseDataHoursDays {
  _0?: OpenClose2 | null;
  _1?: OpenClose2 | null;
  _2?: OpenClose2 | null;
  _3?: OpenClose2 | null;
  _4?: OpenClose2 | null;
  _5?: OpenClose2 | null;
  _6?: OpenClose2 | null;
}

export function UpdateWorldAttendantResponseDataHoursDaysFromJSON(json: any): UpdateWorldAttendantResponseDataHoursDays {
  return UpdateWorldAttendantResponseDataHoursDaysFromJSONTyped(json, false);
}

export function UpdateWorldAttendantResponseDataHoursDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantResponseDataHoursDays {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_0': !exists(json, '0') ? undefined : OpenClose2FromJSON(json['0']),
    '_1': !exists(json, '1') ? undefined : OpenClose2FromJSON(json['1']),
    '_2': !exists(json, '2') ? undefined : OpenClose2FromJSON(json['2']),
    '_3': !exists(json, '3') ? undefined : OpenClose2FromJSON(json['3']),
    '_4': !exists(json, '4') ? undefined : OpenClose2FromJSON(json['4']),
    '_5': !exists(json, '5') ? undefined : OpenClose2FromJSON(json['5']),
    '_6': !exists(json, '6') ? undefined : OpenClose2FromJSON(json['6']),
  };
}

export function UpdateWorldAttendantResponseDataHoursDaysToJSON(value?: UpdateWorldAttendantResponseDataHoursDays | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '0': OpenClose2ToJSON(value._0),
    '1': OpenClose2ToJSON(value._1),
    '2': OpenClose2ToJSON(value._2),
    '3': OpenClose2ToJSON(value._3),
    '4': OpenClose2ToJSON(value._4),
    '5': OpenClose2ToJSON(value._5),
    '6': OpenClose2ToJSON(value._6),
  };
}

