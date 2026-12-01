import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscordResponseDataFeedsEventsItem,
  GetDiscordResponseDataFeedsEventsItemFromJSON,
  GetDiscordResponseDataFeedsEventsItemFromJSONTyped,
  GetDiscordResponseDataFeedsEventsItemToJSON,
} from './GetDiscordResponseDataFeedsEventsItem.ts';

export interface GetDiscordResponseDataFeeds {
  id: string;
  guildId: string;
  channelId: string;
  storefrontId?: string | null;
  events: Array<GetDiscordResponseDataFeedsEventsItem>;
  createdAt: string;
}

export function GetDiscordResponseDataFeedsFromJSON(json: any): GetDiscordResponseDataFeeds {
  return GetDiscordResponseDataFeedsFromJSONTyped(json, false);
}

export function GetDiscordResponseDataFeedsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponseDataFeeds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'guildId': json['guildId'],
    'channelId': json['channelId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'events': ((json['events'] as Array<any>).map(GetDiscordResponseDataFeedsEventsItemFromJSON)),
    'createdAt': json['createdAt'],
  };
}

export function GetDiscordResponseDataFeedsToJSON(value?: GetDiscordResponseDataFeeds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'guildId': value.guildId,
    'channelId': value.channelId,
    'storefrontId': value.storefrontId,
    'events': ((value.events as Array<any>).map(GetDiscordResponseDataFeedsEventsItemToJSON)),
    'createdAt': value.createdAt,
  };
}

