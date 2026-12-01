import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketEntityResponseEntities,
  GetVaultMarketEntityResponseEntitiesFromJSON,
  GetVaultMarketEntityResponseEntitiesFromJSONTyped,
  GetVaultMarketEntityResponseEntitiesToJSON,
} from './GetVaultMarketEntityResponseEntities.ts';
import {
  GetVaultMarketEntityResponseInvitations,
  GetVaultMarketEntityResponseInvitationsFromJSON,
  GetVaultMarketEntityResponseInvitationsFromJSONTyped,
  GetVaultMarketEntityResponseInvitationsToJSON,
} from './GetVaultMarketEntityResponseInvitations.ts';

export interface GetVaultMarketEntityResponse {
  entities: Array<GetVaultMarketEntityResponseEntities>;
  invitations: Array<GetVaultMarketEntityResponseInvitations>;
}

export function GetVaultMarketEntityResponseFromJSON(json: any): GetVaultMarketEntityResponse {
  return GetVaultMarketEntityResponseFromJSONTyped(json, false);
}

export function GetVaultMarketEntityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entities': ((json['entities'] as Array<any>).map(GetVaultMarketEntityResponseEntitiesFromJSON)),
    'invitations': ((json['invitations'] as Array<any>).map(GetVaultMarketEntityResponseInvitationsFromJSON)),
  };
}

export function GetVaultMarketEntityResponseToJSON(value?: GetVaultMarketEntityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entities': ((value.entities as Array<any>).map(GetVaultMarketEntityResponseEntitiesToJSON)),
    'invitations': ((value.invitations as Array<any>).map(GetVaultMarketEntityResponseInvitationsToJSON)),
  };
}

