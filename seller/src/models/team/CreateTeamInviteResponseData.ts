import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTeamInviteResponseDataStores,
  CreateTeamInviteResponseDataStoresFromJSON,
  CreateTeamInviteResponseDataStoresFromJSONTyped,
  CreateTeamInviteResponseDataStoresToJSON,
} from './CreateTeamInviteResponseDataStores.ts';

export interface CreateTeamInviteResponseData {
  id: string;
  inviteeEmail: string;
  stores: Array<CreateTeamInviteResponseDataStores>;
  expiresAt: string;
  acceptUrl?: string | null;
}

export function CreateTeamInviteResponseDataFromJSON(json: any): CreateTeamInviteResponseData {
  return CreateTeamInviteResponseDataFromJSONTyped(json, false);
}

export function CreateTeamInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'inviteeEmail': json['inviteeEmail'],
    'stores': ((json['stores'] as Array<any>).map(CreateTeamInviteResponseDataStoresFromJSON)),
    'expiresAt': json['expiresAt'],
    'acceptUrl': !exists(json, 'acceptUrl') ? undefined : json['acceptUrl'],
  };
}

export function CreateTeamInviteResponseDataToJSON(value?: CreateTeamInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'inviteeEmail': value.inviteeEmail,
    'stores': ((value.stores as Array<any>).map(CreateTeamInviteResponseDataStoresToJSON)),
    'expiresAt': value.expiresAt,
    'acceptUrl': value.acceptUrl,
  };
}

