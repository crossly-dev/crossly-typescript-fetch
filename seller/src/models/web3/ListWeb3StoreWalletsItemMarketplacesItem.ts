export enum ListWeb3StoreWalletsItemMarketplacesItem {
  Rarible = 'rarible',
  MagicEden = 'magic_eden',
  Tensor = 'tensor',
  Opensea = 'opensea'
}

export function ListWeb3StoreWalletsItemMarketplacesItemFromJSON(json: any): ListWeb3StoreWalletsItemMarketplacesItem {
  return ListWeb3StoreWalletsItemMarketplacesItemFromJSONTyped(json, false);
}

export function ListWeb3StoreWalletsItemMarketplacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3StoreWalletsItemMarketplacesItem {
  return json as ListWeb3StoreWalletsItemMarketplacesItem;
}

export function ListWeb3StoreWalletsItemMarketplacesItemToJSON(value?: ListWeb3StoreWalletsItemMarketplacesItem | null): any {
  return value as any;
}

