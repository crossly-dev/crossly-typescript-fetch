export enum GetWorldExperienceTeamResponseDataYouPermissionsItem {
  Settings = 'settings',
  View = 'view',
  Publish = 'publish',
  Monetize = 'monetize',
  EditInstances = 'edit_instances',
  EditScripts = 'edit_scripts',
  DataLiveRead = 'data_live_read',
  DataLiveWrite = 'data_live_write',
  Analytics = 'analytics',
  Playtest = 'playtest',
  ManageCollaborators = 'manage_collaborators',
  PayoutSplits = 'payout_splits',
  Upload = 'upload',
  Archive = 'archive'
}

export function GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSON(json: any): GetWorldExperienceTeamResponseDataYouPermissionsItem {
  return GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSONTyped(json, false);
}

export function GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponseDataYouPermissionsItem {
  return json as GetWorldExperienceTeamResponseDataYouPermissionsItem;
}

export function GetWorldExperienceTeamResponseDataYouPermissionsItemToJSON(value?: GetWorldExperienceTeamResponseDataYouPermissionsItem | null): any {
  return value as any;
}

