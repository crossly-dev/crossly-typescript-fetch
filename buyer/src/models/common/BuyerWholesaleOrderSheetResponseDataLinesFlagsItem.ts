export enum BuyerWholesaleOrderSheetResponseDataLinesFlagsItem {
  Unavailable = 'unavailable',
  OutOfStock = 'out_of_stock',
  ShortStock = 'short_stock',
  PriceHidden = 'price_hidden',
  NeedsOption = 'needs_option'
}

export function BuyerWholesaleOrderSheetResponseDataLinesFlagsItemFromJSON(json: any): BuyerWholesaleOrderSheetResponseDataLinesFlagsItem {
  return BuyerWholesaleOrderSheetResponseDataLinesFlagsItemFromJSONTyped(json, false);
}

export function BuyerWholesaleOrderSheetResponseDataLinesFlagsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseDataLinesFlagsItem {
  return json as BuyerWholesaleOrderSheetResponseDataLinesFlagsItem;
}

export function BuyerWholesaleOrderSheetResponseDataLinesFlagsItemToJSON(value?: BuyerWholesaleOrderSheetResponseDataLinesFlagsItem | null): any {
  return value as any;
}

