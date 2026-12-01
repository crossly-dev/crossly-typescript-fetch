export enum ListListingChangeSetsItemFieldsItem {
  Brand = 'brand',
  Description = 'description',
  Category = 'category',
  Images = 'images',
  Sku = 'sku',
  Quantity = 'quantity',
  Condition = 'condition',
  Size = 'size',
  Color = 'color',
  Tags = 'tags',
  Title = 'title',
  Price = 'price'
}

export function ListListingChangeSetsItemFieldsItemFromJSON(json: any): ListListingChangeSetsItemFieldsItem {
  return ListListingChangeSetsItemFieldsItemFromJSONTyped(json, false);
}

export function ListListingChangeSetsItemFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingChangeSetsItemFieldsItem {
  return json as ListListingChangeSetsItemFieldsItem;
}

export function ListListingChangeSetsItemFieldsItemToJSON(value?: ListListingChangeSetsItemFieldsItem | null): any {
  return value as any;
}

