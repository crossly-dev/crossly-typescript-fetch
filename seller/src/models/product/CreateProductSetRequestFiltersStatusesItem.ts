export enum CreateProductSetRequestFiltersStatusesItem {
  Active = 'active',
  Draft = 'draft',
  Paused = 'paused',
  Archived = 'archived',
  Sold = 'sold'
}

export function CreateProductSetRequestFiltersStatusesItemFromJSON(json: any): CreateProductSetRequestFiltersStatusesItem {
  return CreateProductSetRequestFiltersStatusesItemFromJSONTyped(json, false);
}

export function CreateProductSetRequestFiltersStatusesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetRequestFiltersStatusesItem {
  return json as CreateProductSetRequestFiltersStatusesItem;
}

export function CreateProductSetRequestFiltersStatusesItemToJSON(value?: CreateProductSetRequestFiltersStatusesItem | null): any {
  return value as any;
}

