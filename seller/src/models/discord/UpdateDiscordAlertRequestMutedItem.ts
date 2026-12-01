export enum UpdateDiscordAlertRequestMutedItem {
  Sale = 'sale',
  Message = 'message',
  Other = 'other',
  ShipBy = 'ship_by',
  Offer = 'offer',
  Disconnected = 'disconnected',
  PublishFailed = 'publish_failed',
  DelistFailed = 'delist_failed',
  StaleListing = 'stale_listing'
}

export function UpdateDiscordAlertRequestMutedItemFromJSON(json: any): UpdateDiscordAlertRequestMutedItem {
  return UpdateDiscordAlertRequestMutedItemFromJSONTyped(json, false);
}

export function UpdateDiscordAlertRequestMutedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertRequestMutedItem {
  return json as UpdateDiscordAlertRequestMutedItem;
}

export function UpdateDiscordAlertRequestMutedItemToJSON(value?: UpdateDiscordAlertRequestMutedItem | null): any {
  return value as any;
}

