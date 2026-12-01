export enum GetDiscordResponseDataAlertsMutedItem {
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

export function GetDiscordResponseDataAlertsMutedItemFromJSON(json: any): GetDiscordResponseDataAlertsMutedItem {
  return GetDiscordResponseDataAlertsMutedItemFromJSONTyped(json, false);
}

export function GetDiscordResponseDataAlertsMutedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponseDataAlertsMutedItem {
  return json as GetDiscordResponseDataAlertsMutedItem;
}

export function GetDiscordResponseDataAlertsMutedItemToJSON(value?: GetDiscordResponseDataAlertsMutedItem | null): any {
  return value as any;
}

