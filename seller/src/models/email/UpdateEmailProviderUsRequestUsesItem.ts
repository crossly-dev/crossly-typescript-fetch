export enum UpdateEmailProviderUsRequestUsesItem {
  Invoices = 'invoices',
  Lookbooks = 'lookbooks',
  Receipts = 'receipts'
}

export function UpdateEmailProviderUsRequestUsesItemFromJSON(json: any): UpdateEmailProviderUsRequestUsesItem {
  return UpdateEmailProviderUsRequestUsesItemFromJSONTyped(json, false);
}

export function UpdateEmailProviderUsRequestUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsRequestUsesItem {
  return json as UpdateEmailProviderUsRequestUsesItem;
}

export function UpdateEmailProviderUsRequestUsesItemToJSON(value?: UpdateEmailProviderUsRequestUsesItem | null): any {
  return value as any;
}

