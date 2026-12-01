import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityByIdResponseMembers {
  id: string;
  userId: string;
  email?: string | null;
  name?: string | null;
  role: string;
  status: string;
  invitedAt: string;
  acceptedAt?: string | null;
}

export function GetVaultMarketEntityByIdResponseMembersFromJSON(json: any): GetVaultMarketEntityByIdResponseMembers {
  return GetVaultMarketEntityByIdResponseMembersFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'role': json['role'],
    'status': json['status'],
    'invitedAt': json['invitedAt'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
  };
}

export function GetVaultMarketEntityByIdResponseMembersToJSON(value?: GetVaultMarketEntityByIdResponseMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'email': value.email,
    'name': value.name,
    'role': value.role,
    'status': value.status,
    'invitedAt': value.invitedAt,
    'acceptedAt': value.acceptedAt,
  };
}

