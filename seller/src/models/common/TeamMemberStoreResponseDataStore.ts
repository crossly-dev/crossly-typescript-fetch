import { exists, mapValues } from '../../runtime.ts';
export interface TeamMemberStoreResponseDataStore {
  key: string;
  storefrontId?: string | null;
  name: string;
}

export function TeamMemberStoreResponseDataStoreFromJSON(json: any): TeamMemberStoreResponseDataStore {
  return TeamMemberStoreResponseDataStoreFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'name': json['name'],
  };
}

export function TeamMemberStoreResponseDataStoreToJSON(value?: TeamMemberStoreResponseDataStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'storefrontId': value.storefrontId,
    'name': value.name,
  };
}

