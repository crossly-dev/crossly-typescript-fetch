import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointInviteResponse {
  userId: string;
  rights: CreateVaultMarketJointInviteResponseRightsEnum;
  expiresAt: string;
}

export enum CreateVaultMarketJointInviteResponseRightsEnum {
  Full = 'full',
  View = 'view',
  Trade = 'trade'
}

export function CreateVaultMarketJointInviteResponseFromJSON(json: any): CreateVaultMarketJointInviteResponse {
  return CreateVaultMarketJointInviteResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'rights': json['rights'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateVaultMarketJointInviteResponseToJSON(value?: CreateVaultMarketJointInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'rights': value.rights,
    'expiresAt': value.expiresAt,
  };
}

