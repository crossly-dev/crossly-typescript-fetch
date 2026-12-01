import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderEvidenceResponseDataGradeSignals,
  GetOrderEvidenceResponseDataGradeSignalsFromJSON,
  GetOrderEvidenceResponseDataGradeSignalsFromJSONTyped,
  GetOrderEvidenceResponseDataGradeSignalsToJSON,
} from './GetOrderEvidenceResponseDataGradeSignals.ts';

export interface GetOrderEvidenceResponseDataGrade {
  grade: GetOrderEvidenceResponseDataGradeGradeEnum;
  points: number;
  signals: Array<GetOrderEvidenceResponseDataGradeSignals>;
  /**
   * The single most valuable thing not yet done, phrased as an action.
   * 
   * One, not a checklist. A seller given six things to fix does none of
   * them; a seller given the one worth the most does that one.
   */
  nextStep?: string | null;
}

export enum GetOrderEvidenceResponseDataGradeGradeEnum {
  None = 'none',
  Basic = 'basic',
  Strong = 'strong',
  Conclusive = 'conclusive'
}

export function GetOrderEvidenceResponseDataGradeFromJSON(json: any): GetOrderEvidenceResponseDataGrade {
  return GetOrderEvidenceResponseDataGradeFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataGradeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataGrade {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grade': json['grade'],
    'points': json['points'],
    'signals': ((json['signals'] as Array<any>).map(GetOrderEvidenceResponseDataGradeSignalsFromJSON)),
    'nextStep': !exists(json, 'nextStep') ? undefined : json['nextStep'],
  };
}

export function GetOrderEvidenceResponseDataGradeToJSON(value?: GetOrderEvidenceResponseDataGrade | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grade': value.grade,
    'points': value.points,
    'signals': ((value.signals as Array<any>).map(GetOrderEvidenceResponseDataGradeSignalsToJSON)),
    'nextStep': value.nextStep,
  };
}

