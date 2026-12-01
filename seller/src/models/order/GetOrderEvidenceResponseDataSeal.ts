import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderEvidenceResponseDataSealAssessment,
  GetOrderEvidenceResponseDataSealAssessmentFromJSON,
  GetOrderEvidenceResponseDataSealAssessmentFromJSONTyped,
  GetOrderEvidenceResponseDataSealAssessmentToJSON,
} from './GetOrderEvidenceResponseDataSealAssessment.ts';
import {
  GetOrderEvidenceResponseDataSealSeals,
  GetOrderEvidenceResponseDataSealSealsFromJSON,
  GetOrderEvidenceResponseDataSealSealsFromJSONTyped,
  GetOrderEvidenceResponseDataSealSealsToJSON,
} from './GetOrderEvidenceResponseDataSealSeals.ts';

export interface GetOrderEvidenceResponseDataSeal {
  assessment: GetOrderEvidenceResponseDataSealAssessment;
  /**
   * How many packing frames were searched to find the dispatch frame shot
   * closest to the arrival angle. Null when the dispatch reading was simply
   * the frame the recorder ended on.
   * 
   * Surfaced rather than kept internal: "the best of eighteen frames
   * matched" is a weaker claim than "the frame we took matched", and a
   * reviewer has to be able to tell them apart. See frame-match.ts.
   */
  dispatchSearchedFrames?: number | null;
  hasDispatch: boolean;
  hasArrival: boolean;
  /**
   * Which frame the arrival side of the comparison came from.
   */
  arrivalSource?: GetOrderEvidenceResponseDataSealArrivalSourceEnum;
  /**
   * A courier photo exists, even if the seal was not legible in it.
   */
  hasCourierPhoto: boolean;
  /**
   * How many seals the parcel carries (one per way in).
   */
  total: number;
  /**
   * Each seal's own comparison, by position.
   */
  seals: Array<GetOrderEvidenceResponseDataSealSeals>;
  /**
   * Arrival-side photos of a seal that is none of this order's.
   */
  foreignSeals: number;
}

export enum GetOrderEvidenceResponseDataSealArrivalSourceEnum {
  Buyer = 'buyer',
  Courier = 'courier'
}

export function GetOrderEvidenceResponseDataSealFromJSON(json: any): GetOrderEvidenceResponseDataSeal {
  return GetOrderEvidenceResponseDataSealFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataSeal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assessment': GetOrderEvidenceResponseDataSealAssessmentFromJSON(json['assessment']),
    'dispatchSearchedFrames': !exists(json, 'dispatchSearchedFrames') ? undefined : json['dispatchSearchedFrames'],
    'hasDispatch': json['hasDispatch'],
    'hasArrival': json['hasArrival'],
    'arrivalSource': !exists(json, 'arrivalSource') ? undefined : json['arrivalSource'],
    'hasCourierPhoto': json['hasCourierPhoto'],
    'total': json['total'],
    'seals': ((json['seals'] as Array<any>).map(GetOrderEvidenceResponseDataSealSealsFromJSON)),
    'foreignSeals': json['foreignSeals'],
  };
}

export function GetOrderEvidenceResponseDataSealToJSON(value?: GetOrderEvidenceResponseDataSeal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assessment': GetOrderEvidenceResponseDataSealAssessmentToJSON(value.assessment),
    'dispatchSearchedFrames': value.dispatchSearchedFrames,
    'hasDispatch': value.hasDispatch,
    'hasArrival': value.hasArrival,
    'arrivalSource': value.arrivalSource,
    'hasCourierPhoto': value.hasCourierPhoto,
    'total': value.total,
    'seals': ((value.seals as Array<any>).map(GetOrderEvidenceResponseDataSealSealsToJSON)),
    'foreignSeals': value.foreignSeals,
  };
}

