import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectResponseData {
  subjectId: string;
  externalUserId: string;
  createdAt: Date;
}

export function CreateCbxSubjectResponseDataFromJSON(json: any): CreateCbxSubjectResponseData {
  return CreateCbxSubjectResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSubjectResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'externalUserId': json['externalUserId'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function CreateCbxSubjectResponseDataToJSON(value?: CreateCbxSubjectResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'externalUserId': value.externalUserId,
    'createdAt': (value.createdAt.toISOString()),
  };
}

