import { exists, mapValues } from '../../runtime.ts';
export interface UserIdRequest {
  userId: string;
}

export function UserIdRequestFromJSON(json: any): UserIdRequest {
  return UserIdRequestFromJSONTyped(json, false);
}

export function UserIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UserIdRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
  };
}

export function UserIdRequestToJSON(value?: UserIdRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
  };
}

