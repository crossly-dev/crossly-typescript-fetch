export enum ListWalletDefaultsItemRefKindsItem {
  Game = 'game',
  Collection = 'collection'
}

export function ListWalletDefaultsItemRefKindsItemFromJSON(json: any): ListWalletDefaultsItemRefKindsItem {
  return ListWalletDefaultsItemRefKindsItemFromJSONTyped(json, false);
}

export function ListWalletDefaultsItemRefKindsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItemRefKindsItem {
  return json as ListWalletDefaultsItemRefKindsItem;
}

export function ListWalletDefaultsItemRefKindsItemToJSON(value?: ListWalletDefaultsItemRefKindsItem | null): any {
  return value as any;
}

