export enum CreateSavedViewRequestLayoutMobileMetaItem {
  UpdatedAt = 'updated_at',
  Sku = 'sku',
  Quantity = 'quantity',
  Tags = 'tags',
  Labels = 'labels',
  DaysListed = 'days_listed',
  Quality = 'quality',
  Engagement = 'engagement'
}

export function CreateSavedViewRequestLayoutMobileMetaItemFromJSON(json: any): CreateSavedViewRequestLayoutMobileMetaItem {
  return CreateSavedViewRequestLayoutMobileMetaItemFromJSONTyped(json, false);
}

export function CreateSavedViewRequestLayoutMobileMetaItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSavedViewRequestLayoutMobileMetaItem {
  return json as CreateSavedViewRequestLayoutMobileMetaItem;
}

export function CreateSavedViewRequestLayoutMobileMetaItemToJSON(value?: CreateSavedViewRequestLayoutMobileMetaItem | null): any {
  return value as any;
}

