import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectGrantResponseData {
  grantId?: string | null;
  duplicate: boolean;
}

export function CreateCbxSubjectGrantResponseDataFromJSON(json: any): CreateCbxSubjectGrantResponseData {
  return CreateCbxSubjectGrantResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSubjectGrantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grantId': !exists(json, 'grantId') ? undefined : json['grantId'],
    'duplicate': json['duplicate'],
  };
}

export function CreateCbxSubjectGrantResponseDataToJSON(value?: CreateCbxSubjectGrantResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grantId': value.grantId,
    'duplicate': value.duplicate,
  };
}

