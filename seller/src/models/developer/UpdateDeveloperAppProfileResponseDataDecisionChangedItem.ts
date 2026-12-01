export enum UpdateDeveloperAppProfileResponseDataDecisionChangedItem {
  nameOption = 'name',
  scopes = 'scopes',
  audience = 'audience'
}

export function UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSON(json: any): UpdateDeveloperAppProfileResponseDataDecisionChangedItem {
  return UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSONTyped(json, false);
}

export function UpdateDeveloperAppProfileResponseDataDecisionChangedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppProfileResponseDataDecisionChangedItem {
  return json as UpdateDeveloperAppProfileResponseDataDecisionChangedItem;
}

export function UpdateDeveloperAppProfileResponseDataDecisionChangedItemToJSON(value?: UpdateDeveloperAppProfileResponseDataDecisionChangedItem | null): any {
  return value as any;
}

