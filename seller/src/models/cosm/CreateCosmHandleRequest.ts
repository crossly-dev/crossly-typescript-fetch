import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmHandleRequest {
  subjectId: string;
  handle: string;
}

export function CreateCosmHandleRequestFromJSON(json: any): CreateCosmHandleRequest {
  return CreateCosmHandleRequestFromJSONTyped(json, false);
}

export function CreateCosmHandleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmHandleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'handle': json['handle'],
  };
}

export function CreateCosmHandleRequestToJSON(value?: CreateCosmHandleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'handle': value.handle,
  };
}

