import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataGrading {
  grader: string;
  grade: string;
  certNumber?: string | null;
}

export function GetBuyerPassportResponseDataGradingFromJSON(json: any): GetBuyerPassportResponseDataGrading {
  return GetBuyerPassportResponseDataGradingFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataGradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataGrading {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grader': json['grader'],
    'grade': json['grade'],
    'certNumber': !exists(json, 'certNumber') ? undefined : json['certNumber'],
  };
}

export function GetBuyerPassportResponseDataGradingToJSON(value?: GetBuyerPassportResponseDataGrading | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grader': value.grader,
    'grade': value.grade,
    'certNumber': value.certNumber,
  };
}

