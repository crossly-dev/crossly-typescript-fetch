import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointMemberRightResponse {
  userId: string;
  rights: CreateVaultMarketJointMemberRightResponseRightsEnum;
}

export enum CreateVaultMarketJointMemberRightResponseRightsEnum {
  Full = 'full',
  View = 'view',
  Trade = 'trade'
}

export function CreateVaultMarketJointMemberRightResponseFromJSON(json: any): CreateVaultMarketJointMemberRightResponse {
  return CreateVaultMarketJointMemberRightResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointMemberRightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointMemberRightResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'rights': json['rights'],
  };
}

export function CreateVaultMarketJointMemberRightResponseToJSON(value?: CreateVaultMarketJointMemberRightResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'rights': value.rights,
  };
}

