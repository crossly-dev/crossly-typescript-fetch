export enum ListProductFeedsItemFiltersStatusesItem {
  InStock = 'in_stock',
  OutOfStock = 'out_of_stock',
  OnSale = 'on_sale'
}

export function ListProductFeedsItemFiltersStatusesItemFromJSON(json: any): ListProductFeedsItemFiltersStatusesItem {
  return ListProductFeedsItemFiltersStatusesItemFromJSONTyped(json, false);
}

export function ListProductFeedsItemFiltersStatusesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFiltersStatusesItem {
  return json as ListProductFeedsItemFiltersStatusesItem;
}

export function ListProductFeedsItemFiltersStatusesItemToJSON(value?: ListProductFeedsItemFiltersStatusesItem | null): any {
  return value as any;
}

