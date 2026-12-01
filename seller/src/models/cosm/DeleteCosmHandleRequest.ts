import { exists, mapValues } from '../../runtime.ts';
export interface DeleteCosmHandleRequest {
  subjectId: string;
  reason: string;
}

export function DeleteCosmHandleRequestFromJSON(json: any): DeleteCosmHandleRequest {
  return DeleteCosmHandleRequestFromJSONTyped(json, false);
}

export function DeleteCosmHandleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmHandleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'reason': json['reason'],
  };
}

export function DeleteCosmHandleRequestToJSON(value?: DeleteCosmHandleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'reason': value.reason,
  };
}

