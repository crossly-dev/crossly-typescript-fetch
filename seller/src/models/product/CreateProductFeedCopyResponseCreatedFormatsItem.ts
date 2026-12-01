export enum CreateProductFeedCopyResponseCreatedFormatsItem {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function CreateProductFeedCopyResponseCreatedFormatsItemFromJSON(json: any): CreateProductFeedCopyResponseCreatedFormatsItem {
  return CreateProductFeedCopyResponseCreatedFormatsItemFromJSONTyped(json, false);
}

export function CreateProductFeedCopyResponseCreatedFormatsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreatedFormatsItem {
  return json as CreateProductFeedCopyResponseCreatedFormatsItem;
}

export function CreateProductFeedCopyResponseCreatedFormatsItemToJSON(value?: CreateProductFeedCopyResponseCreatedFormatsItem | null): any {
  return value as any;
}

