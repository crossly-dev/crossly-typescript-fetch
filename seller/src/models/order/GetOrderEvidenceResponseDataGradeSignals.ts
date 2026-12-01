import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataGradeSignals {
  key: GetOrderEvidenceResponseDataGradeSignalsKeyEnum;
  points: number;
  /**
   * Shown to the seller verbatim. Must read as a fact, not a verdict.
   */
  detail: string;
}

export enum GetOrderEvidenceResponseDataGradeSignalsKeyEnum {
  PackingCapture = 'packing_capture',
  ContinuousTake = 'continuous_take',
  SealVerified = 'seal_verified',
  SerialPreRecorded = 'serial_pre_recorded',
  SerialSeenOnFrame = 'serial_seen_on_frame',
  ArrivalCondition = 'arrival_condition'
}

export function GetOrderEvidenceResponseDataGradeSignalsFromJSON(json: any): GetOrderEvidenceResponseDataGradeSignals {
  return GetOrderEvidenceResponseDataGradeSignalsFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataGradeSignalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataGradeSignals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'points': json['points'],
    'detail': json['detail'],
  };
}

export function GetOrderEvidenceResponseDataGradeSignalsToJSON(value?: GetOrderEvidenceResponseDataGradeSignals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'points': value.points,
    'detail': value.detail,
  };
}

