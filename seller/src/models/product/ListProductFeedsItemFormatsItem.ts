export enum ListProductFeedsItemFormatsItem {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function ListProductFeedsItemFormatsItemFromJSON(json: any): ListProductFeedsItemFormatsItem {
  return ListProductFeedsItemFormatsItemFromJSONTyped(json, false);
}

export function ListProductFeedsItemFormatsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFormatsItem {
  return json as ListProductFeedsItemFormatsItem;
}

export function ListProductFeedsItemFormatsItemToJSON(value?: ListProductFeedsItemFormatsItem | null): any {
  return value as any;
}

