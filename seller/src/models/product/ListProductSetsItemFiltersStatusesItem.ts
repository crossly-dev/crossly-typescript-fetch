export enum ListProductSetsItemFiltersStatusesItem {
  Active = 'active',
  Draft = 'draft',
  Paused = 'paused',
  Archived = 'archived',
  Sold = 'sold'
}

export function ListProductSetsItemFiltersStatusesItemFromJSON(json: any): ListProductSetsItemFiltersStatusesItem {
  return ListProductSetsItemFiltersStatusesItemFromJSONTyped(json, false);
}

export function ListProductSetsItemFiltersStatusesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductSetsItemFiltersStatusesItem {
  return json as ListProductSetsItemFiltersStatusesItem;
}

export function ListProductSetsItemFiltersStatusesItemToJSON(value?: ListProductSetsItemFiltersStatusesItem | null): any {
  return value as any;
}

