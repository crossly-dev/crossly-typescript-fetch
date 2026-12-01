import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointMemberRemoveResponse {
  userId: string;
  status: string;
  unitsReturned: number;
  jointStatus: string;
}

export function CreateVaultMarketJointMemberRemoveResponseFromJSON(json: any): CreateVaultMarketJointMemberRemoveResponse {
  return CreateVaultMarketJointMemberRemoveResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointMemberRemoveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointMemberRemoveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'status': json['status'],
    'unitsReturned': json['unitsReturned'],
    'jointStatus': json['jointStatus'],
  };
}

export function CreateVaultMarketJointMemberRemoveResponseToJSON(value?: CreateVaultMarketJointMemberRemoveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'status': value.status,
    'unitsReturned': value.unitsReturned,
    'jointStatus': value.jointStatus,
  };
}

