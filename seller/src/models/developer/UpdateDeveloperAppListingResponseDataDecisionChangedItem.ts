export enum UpdateDeveloperAppListingResponseDataDecisionChangedItem {
  nameOption = 'name',
  scopes = 'scopes',
  audience = 'audience'
}

export function UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSON(json: any): UpdateDeveloperAppListingResponseDataDecisionChangedItem {
  return UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSONTyped(json, false);
}

export function UpdateDeveloperAppListingResponseDataDecisionChangedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingResponseDataDecisionChangedItem {
  return json as UpdateDeveloperAppListingResponseDataDecisionChangedItem;
}

export function UpdateDeveloperAppListingResponseDataDecisionChangedItemToJSON(value?: UpdateDeveloperAppListingResponseDataDecisionChangedItem | null): any {
  return value as any;
}

