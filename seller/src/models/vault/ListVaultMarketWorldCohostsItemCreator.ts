import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketWorldCohostsItemCreator {
  handle?: string | null;
  displayName: string;
  avatarUrl?: string | null;
  profileUrl?: string | null;
}

export function ListVaultMarketWorldCohostsItemCreatorFromJSON(json: any): ListVaultMarketWorldCohostsItemCreator {
  return ListVaultMarketWorldCohostsItemCreatorFromJSONTyped(json, false);
}

export function ListVaultMarketWorldCohostsItemCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCohostsItemCreator {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'displayName': json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'profileUrl': !exists(json, 'profileUrl') ? undefined : json['profileUrl'],
  };
}

export function ListVaultMarketWorldCohostsItemCreatorToJSON(value?: ListVaultMarketWorldCohostsItemCreator | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'profileUrl': value.profileUrl,
  };
}

