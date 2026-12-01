export enum CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem {
  Unavailable = 'unavailable',
  OutOfStock = 'out_of_stock',
  ShortStock = 'short_stock',
  PriceHidden = 'price_hidden',
  NeedsOption = 'needs_option'
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSON(json: any): CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem {
  return CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem {
  return json as CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem;
}

export function CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItemToJSON(value?: CreateBuyerWholesaleUploadValidateResponseDataLinesFlagsItem | null): any {
  return value as any;
}

