import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketJointResponseInvited {
  to: string;
  ok: boolean;
  error?: string | null;
}

export function CreateVaultMarketJointResponseInvitedFromJSON(json: any): CreateVaultMarketJointResponseInvited {
  return CreateVaultMarketJointResponseInvitedFromJSONTyped(json, false);
}

export function CreateVaultMarketJointResponseInvitedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointResponseInvited {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'to': json['to'],
    'ok': json['ok'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateVaultMarketJointResponseInvitedToJSON(value?: CreateVaultMarketJointResponseInvited | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'to': value.to,
    'ok': value.ok,
    'error': value.error,
  };
}

