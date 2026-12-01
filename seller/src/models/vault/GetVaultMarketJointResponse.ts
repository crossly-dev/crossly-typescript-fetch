import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketJointByIdResponseGate,
  GetVaultMarketJointByIdResponseGateFromJSON,
  GetVaultMarketJointByIdResponseGateFromJSONTyped,
  GetVaultMarketJointByIdResponseGateToJSON,
} from './GetVaultMarketJointByIdResponseGate.ts';
import {
  GetVaultMarketJointResponseInvitations,
  GetVaultMarketJointResponseInvitationsFromJSON,
  GetVaultMarketJointResponseInvitationsFromJSONTyped,
  GetVaultMarketJointResponseInvitationsToJSON,
} from './GetVaultMarketJointResponseInvitations.ts';
import {
  GetVaultMarketJointResponseVaults,
  GetVaultMarketJointResponseVaultsFromJSON,
  GetVaultMarketJointResponseVaultsFromJSONTyped,
  GetVaultMarketJointResponseVaultsToJSON,
} from './GetVaultMarketJointResponseVaults.ts';

export interface GetVaultMarketJointResponse {
  gate: GetVaultMarketJointByIdResponseGate;
  vaults: Array<GetVaultMarketJointResponseVaults>;
  invitations: Array<GetVaultMarketJointResponseInvitations>;
}

export function GetVaultMarketJointResponseFromJSON(json: any): GetVaultMarketJointResponse {
  return GetVaultMarketJointResponseFromJSONTyped(json, false);
}

export function GetVaultMarketJointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gate': GetVaultMarketJointByIdResponseGateFromJSON(json['gate']),
    'vaults': ((json['vaults'] as Array<any>).map(GetVaultMarketJointResponseVaultsFromJSON)),
    'invitations': ((json['invitations'] as Array<any>).map(GetVaultMarketJointResponseInvitationsFromJSON)),
  };
}

export function GetVaultMarketJointResponseToJSON(value?: GetVaultMarketJointResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gate': GetVaultMarketJointByIdResponseGateToJSON(value.gate),
    'vaults': ((value.vaults as Array<any>).map(GetVaultMarketJointResponseVaultsToJSON)),
    'invitations': ((value.invitations as Array<any>).map(GetVaultMarketJointResponseInvitationsToJSON)),
  };
}

