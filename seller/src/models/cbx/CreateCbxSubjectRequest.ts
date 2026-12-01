import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectRequest {
  externalUserId: string;
}

export function CreateCbxSubjectRequestFromJSON(json: any): CreateCbxSubjectRequest {
  return CreateCbxSubjectRequestFromJSONTyped(json, false);
}

export function CreateCbxSubjectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'externalUserId': json['externalUserId'],
  };
}

export function CreateCbxSubjectRequestToJSON(value?: CreateCbxSubjectRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'externalUserId': value.externalUserId,
  };
}

