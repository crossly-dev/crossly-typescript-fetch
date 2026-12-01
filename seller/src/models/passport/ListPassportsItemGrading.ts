import { exists, mapValues } from '../../runtime.ts';
export interface ListPassportsItemGrading {
  graderSlug: string;
  grade: string;
  certNumber?: string | null;
  verifiedAt?: string | null;
}

export function ListPassportsItemGradingFromJSON(json: any): ListPassportsItemGrading {
  return ListPassportsItemGradingFromJSONTyped(json, false);
}

export function ListPassportsItemGradingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportsItemGrading {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'grade': json['grade'],
    'certNumber': !exists(json, 'certNumber') ? undefined : json['certNumber'],
    'verifiedAt': !exists(json, 'verifiedAt') ? undefined : json['verifiedAt'],
  };
}

export function ListPassportsItemGradingToJSON(value?: ListPassportsItemGrading | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'grade': value.grade,
    'certNumber': value.certNumber,
    'verifiedAt': value.verifiedAt,
  };
}

