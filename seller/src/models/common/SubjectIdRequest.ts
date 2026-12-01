import { exists, mapValues } from '../../runtime.ts';
export interface SubjectIdRequest {
  subjectId: string;
}

export function SubjectIdRequestFromJSON(json: any): SubjectIdRequest {
  return SubjectIdRequestFromJSONTyped(json, false);
}

export function SubjectIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): SubjectIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
  };
}

export function SubjectIdRequestToJSON(value?: SubjectIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
  };
}

