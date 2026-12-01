export enum UpdateEmailProviderUsResponseDataUsesItem {
  Invoices = 'invoices',
  Lookbooks = 'lookbooks',
  Receipts = 'receipts'
}

export function UpdateEmailProviderUsResponseDataUsesItemFromJSON(json: any): UpdateEmailProviderUsResponseDataUsesItem {
  return UpdateEmailProviderUsResponseDataUsesItemFromJSONTyped(json, false);
}

export function UpdateEmailProviderUsResponseDataUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsResponseDataUsesItem {
  return json as UpdateEmailProviderUsResponseDataUsesItem;
}

export function UpdateEmailProviderUsResponseDataUsesItemToJSON(value?: UpdateEmailProviderUsResponseDataUsesItem | null): any {
  return value as any;
}

