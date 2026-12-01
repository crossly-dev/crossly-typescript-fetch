import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPopReportResponseFocus {
  graderSlug: string;
  graderName: string;
  gradeKey: string;
  grade: string;
  /**
   * Copies at exactly this grade (0 when the report lists none).
   */
  pop: number;
  /**
   * Copies at a better grade from the same grader.
   */
  higher: number;
  /**
   * Every copy the grader has graded of this card.
   */
  total: number;
  asOf: string;
  source: GetVaultMarketPopReportResponseFocusSourceEnum;
}

export enum GetVaultMarketPopReportResponseFocusSourceEnum {
  Provider = 'provider',
  Ops = 'ops'
}

export function GetVaultMarketPopReportResponseFocusFromJSON(json: any): GetVaultMarketPopReportResponseFocus {
  return GetVaultMarketPopReportResponseFocusFromJSONTyped(json, false);
}

export function GetVaultMarketPopReportResponseFocusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPopReportResponseFocus {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'gradeKey': json['gradeKey'],
    'grade': json['grade'],
    'pop': json['pop'],
    'higher': json['higher'],
    'total': json['total'],
    'asOf': json['asOf'],
    'source': json['source'],
  };
}

export function GetVaultMarketPopReportResponseFocusToJSON(value?: GetVaultMarketPopReportResponseFocus | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'gradeKey': value.gradeKey,
    'grade': value.grade,
    'pop': value.pop,
    'higher': value.higher,
    'total': value.total,
    'asOf': value.asOf,
    'source': value.source,
  };
}

