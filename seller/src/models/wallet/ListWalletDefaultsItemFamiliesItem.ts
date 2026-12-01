export enum ListWalletDefaultsItemFamiliesItem {
  Solana = 'solana',
  Evm = 'evm'
}

export function ListWalletDefaultsItemFamiliesItemFromJSON(json: any): ListWalletDefaultsItemFamiliesItem {
  return ListWalletDefaultsItemFamiliesItemFromJSONTyped(json, false);
}

export function ListWalletDefaultsItemFamiliesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItemFamiliesItem {
  return json as ListWalletDefaultsItemFamiliesItem;
}

export function ListWalletDefaultsItemFamiliesItemToJSON(value?: ListWalletDefaultsItemFamiliesItem | null): any {
  return value as any;
}

