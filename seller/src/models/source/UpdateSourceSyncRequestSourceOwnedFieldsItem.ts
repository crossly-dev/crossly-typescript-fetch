export enum UpdateSourceSyncRequestSourceOwnedFieldsItem {
  Brand = 'brand',
  Description = 'description',
  Images = 'images',
  Sku = 'sku',
  Quantity = 'quantity',
  Tags = 'tags',
  Title = 'title',
  Price = 'price'
}

export function UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSON(json: any): UpdateSourceSyncRequestSourceOwnedFieldsItem {
  return UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSONTyped(json, false);
}

export function UpdateSourceSyncRequestSourceOwnedFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSourceSyncRequestSourceOwnedFieldsItem {
  return json as UpdateSourceSyncRequestSourceOwnedFieldsItem;
}

export function UpdateSourceSyncRequestSourceOwnedFieldsItemToJSON(value?: UpdateSourceSyncRequestSourceOwnedFieldsItem | null): any {
  return value as any;
}

