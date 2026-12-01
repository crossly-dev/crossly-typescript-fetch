import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointByIdResponseMembers {
  userId: string;
  name: string;
  rights: string;
  status: string;
  joinedAt?: string | null;
  expiresAt?: string | null;
}

export function GetVaultMarketJointByIdResponseMembersFromJSON(json: any): GetVaultMarketJointByIdResponseMembers {
  return GetVaultMarketJointByIdResponseMembersFromJSONTyped(json, false);
}

export function GetVaultMarketJointByIdResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'rights': json['rights'],
    'status': json['status'],
    'joinedAt': !exists(json, 'joinedAt') ? undefined : json['joinedAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function GetVaultMarketJointByIdResponseMembersToJSON(value?: GetVaultMarketJointByIdResponseMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'rights': value.rights,
    'status': value.status,
    'joinedAt': value.joinedAt,
    'expiresAt': value.expiresAt,
  };
}

