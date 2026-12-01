import { exists, mapValues } from '../../runtime.ts';
export interface UserIdName {
  userId: string;
  name: string;
}

export function UserIdNameFromJSON(json: any): UserIdName {
  return UserIdNameFromJSONTyped(json, false);
}

export function UserIdNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): UserIdName {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
  };
}

export function UserIdNameToJSON(value?: UserIdName | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
  };
}

