import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketJointResponseInvited,
  CreateVaultMarketJointResponseInvitedFromJSON,
  CreateVaultMarketJointResponseInvitedFromJSONTyped,
  CreateVaultMarketJointResponseInvitedToJSON,
} from './CreateVaultMarketJointResponseInvited.ts';

export interface CreateVaultMarketJointResponse {
  id: string;
  status: string;
  invited: Array<CreateVaultMarketJointResponseInvited>;
}

export function CreateVaultMarketJointResponseFromJSON(json: any): CreateVaultMarketJointResponse {
  return CreateVaultMarketJointResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketJointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'invited': ((json['invited'] as Array<any>).map(CreateVaultMarketJointResponseInvitedFromJSON)),
  };
}

export function CreateVaultMarketJointResponseToJSON(value?: CreateVaultMarketJointResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'invited': ((value.invited as Array<any>).map(CreateVaultMarketJointResponseInvitedToJSON)),
  };
}

