export enum CreateProductFeedRequestFiltersStatusesItem {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock',
  OnSale = 'on_sale'
}

export function CreateProductFeedRequestFiltersStatusesItemFromJSON(json: any): CreateProductFeedRequestFiltersStatusesItem {
  return CreateProductFeedRequestFiltersStatusesItemFromJSONTyped(json, false);
}

export function CreateProductFeedRequestFiltersStatusesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestFiltersStatusesItem {
  return json as CreateProductFeedRequestFiltersStatusesItem;
}

export function CreateProductFeedRequestFiltersStatusesItemToJSON(value?: CreateProductFeedRequestFiltersStatusesItem | null): any {
  return value as any;
}

