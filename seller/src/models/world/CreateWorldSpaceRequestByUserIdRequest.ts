import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceRequestByUserIdRequest {
  accept: boolean;
}

export function CreateWorldSpaceRequestByUserIdRequestFromJSON(json: any): CreateWorldSpaceRequestByUserIdRequest {
  return CreateWorldSpaceRequestByUserIdRequestFromJSONTyped(json, false);
}

export function CreateWorldSpaceRequestByUserIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accept': json['accept'],
  };
}

export function CreateWorldSpaceRequestByUserIdRequestToJSON(value?: CreateWorldSpaceRequestByUserIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accept': value.accept,
  };
}

