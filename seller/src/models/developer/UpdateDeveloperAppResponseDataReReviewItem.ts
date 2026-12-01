export enum UpdateDeveloperAppResponseDataReReviewItem {
  nameOption = 'name',
  scopes = 'scopes',
  audience = 'audience'
}

export function UpdateDeveloperAppResponseDataReReviewItemFromJSON(json: any): UpdateDeveloperAppResponseDataReReviewItem {
  return UpdateDeveloperAppResponseDataReReviewItemFromJSONTyped(json, false);
}

export function UpdateDeveloperAppResponseDataReReviewItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppResponseDataReReviewItem {
  return json as UpdateDeveloperAppResponseDataReReviewItem;
}

export function UpdateDeveloperAppResponseDataReReviewItemToJSON(value?: UpdateDeveloperAppResponseDataReReviewItem | null): any {
  return value as any;
}

