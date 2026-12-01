import { exists, mapValues } from '../../runtime.ts';
export interface CreateTeamInviteResponseDataStores {
  storefrontId?: string | null;
}

export function CreateTeamInviteResponseDataStoresFromJSON(json: any): CreateTeamInviteResponseDataStores {
  return CreateTeamInviteResponseDataStoresFromJSONTyped(json, false);
}

export function CreateTeamInviteResponseDataStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponseDataStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
  };
}

export function CreateTeamInviteResponseDataStoresToJSON(value?: CreateTeamInviteResponseDataStores | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
  };
}

