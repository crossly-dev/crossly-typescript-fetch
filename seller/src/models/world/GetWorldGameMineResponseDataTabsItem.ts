export enum GetWorldGameMineResponseDataTabsItem {
  Settings = 'settings',
  Overview = 'overview',
  Details = 'details',
  Badges = 'badges',
  Rewards = 'rewards',
  Access = 'access',
  Places = 'places',
  Localization = 'localization',
  Versions = 'versions',
  Assets = 'assets',
  Safety = 'safety',
  Collaborators = 'collaborators',
  Monetize = 'monetize',
  LiveOps = 'live-ops',
  Servers = 'servers'
}

export function GetWorldGameMineResponseDataTabsItemFromJSON(json: any): GetWorldGameMineResponseDataTabsItem {
  return GetWorldGameMineResponseDataTabsItemFromJSONTyped(json, false);
}

export function GetWorldGameMineResponseDataTabsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataTabsItem {
  return json as GetWorldGameMineResponseDataTabsItem;
}

export function GetWorldGameMineResponseDataTabsItemToJSON(value?: GetWorldGameMineResponseDataTabsItem | null): any {
  return value as any;
}

