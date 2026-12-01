export enum GetProductFeedResponseFormatsItem {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function GetProductFeedResponseFormatsItemFromJSON(json: any): GetProductFeedResponseFormatsItem {
  return GetProductFeedResponseFormatsItemFromJSONTyped(json, false);
}

export function GetProductFeedResponseFormatsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponseFormatsItem {
  return json as GetProductFeedResponseFormatsItem;
}

export function GetProductFeedResponseFormatsItemToJSON(value?: GetProductFeedResponseFormatsItem | null): any {
  return value as any;
}

