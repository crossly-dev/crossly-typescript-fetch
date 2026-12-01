export enum GetDiscordResponseDataFeedsEventsItem {
  Sales = 'sales',
  Listings = 'listings'
}

export function GetDiscordResponseDataFeedsEventsItemFromJSON(json: any): GetDiscordResponseDataFeedsEventsItem {
  return GetDiscordResponseDataFeedsEventsItemFromJSONTyped(json, false);
}

export function GetDiscordResponseDataFeedsEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponseDataFeedsEventsItem {
  return json as GetDiscordResponseDataFeedsEventsItem;
}

export function GetDiscordResponseDataFeedsEventsItemToJSON(value?: GetDiscordResponseDataFeedsEventsItem | null): any {
  return value as any;
}

