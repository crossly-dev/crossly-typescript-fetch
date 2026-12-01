export enum CreateProductFeedRequestFiltersConditionsItem {
  New = 'new',
  Refurbished = 'refurbished',
  Used = 'used'
}

export function CreateProductFeedRequestFiltersConditionsItemFromJSON(json: any): CreateProductFeedRequestFiltersConditionsItem {
  return CreateProductFeedRequestFiltersConditionsItemFromJSONTyped(json, false);
}

export function CreateProductFeedRequestFiltersConditionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestFiltersConditionsItem {
  return json as CreateProductFeedRequestFiltersConditionsItem;
}

export function CreateProductFeedRequestFiltersConditionsItemToJSON(value?: CreateProductFeedRequestFiltersConditionsItem | null): any {
  return value as any;
}

