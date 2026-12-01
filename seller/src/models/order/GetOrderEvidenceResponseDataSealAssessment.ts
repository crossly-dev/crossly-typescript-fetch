import { exists, mapValues } from '../../runtime.ts';
/**
 * The PARCEL's verdict — on a multi-seal parcel, every seal folded together.
 */
export interface GetOrderEvidenceResponseDataSealAssessment {
  verdict: GetOrderEvidenceResponseDataSealAssessmentVerdictEnum;
  reasons: Array<{ [key: string]: any; }>;
  /**
   * One sentence for a human who will read nothing else.
   */
  headline: string;
}

export enum GetOrderEvidenceResponseDataSealAssessmentVerdictEnum {
  Unknown = 'unknown',
  Opened = 'opened',
  Intact = 'intact',
  Suspect = 'suspect'
}

export function GetOrderEvidenceResponseDataSealAssessmentFromJSON(json: any): GetOrderEvidenceResponseDataSealAssessment {
  return GetOrderEvidenceResponseDataSealAssessmentFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataSealAssessmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataSealAssessment {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'reasons': json['reasons'],
    'headline': json['headline'],
  };
}

export function GetOrderEvidenceResponseDataSealAssessmentToJSON(value?: GetOrderEvidenceResponseDataSealAssessment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'reasons': value.reasons,
    'headline': value.headline,
  };
}

