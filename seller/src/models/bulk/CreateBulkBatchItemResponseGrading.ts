import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchItemResponseGrading {
  graderSlug: string;
  /**
   * As the grader writes it: '10', '9.8', 'MS-65'.
   */
  grade: string;
  qualifier?: string | null;
  /**
   * Second axis on a `dual` scale — WATA's seal grade.
   */
  sealGrade?: string | null;
  certNumber?: string | null;
  /**
   * Derived. Never assign by hand — call `gradeKey()`.
   */
  gradeKey: string;
  verifiedAt?: string | null;
}

export function CreateBulkBatchItemResponseGradingFromJSON(json: any): CreateBulkBatchItemResponseGrading {
  return CreateBulkBatchItemResponseGradingFromJSONTyped(json, false);
}

export function CreateBulkBatchItemResponseGradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchItemResponseGrading {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'grade': json['grade'],
    'qualifier': !exists(json, 'qualifier') ? undefined : json['qualifier'],
    'sealGrade': !exists(json, 'sealGrade') ? undefined : json['sealGrade'],
    'certNumber': !exists(json, 'certNumber') ? undefined : json['certNumber'],
    'gradeKey': json['gradeKey'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : json['verifiedAt'],
  };
}

export function CreateBulkBatchItemResponseGradingToJSON(value?: CreateBulkBatchItemResponseGrading | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'grade': value.grade,
    'qualifier': value.qualifier,
    'sealGrade': value.sealGrade,
    'certNumber': value.certNumber,
    'gradeKey': value.gradeKey,
    'verifiedAt': value.verifiedAt,
  };
}

