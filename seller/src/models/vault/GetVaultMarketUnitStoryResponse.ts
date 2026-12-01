import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketUnitStoryResponseBadgesItem,
  GetVaultMarketUnitStoryResponseBadgesItemFromJSON,
  GetVaultMarketUnitStoryResponseBadgesItemFromJSONTyped,
  GetVaultMarketUnitStoryResponseBadgesItemToJSON,
} from './GetVaultMarketUnitStoryResponseBadgesItem.ts';
import {
  GetVaultMarketUnitStoryResponseChain,
  GetVaultMarketUnitStoryResponseChainFromJSON,
  GetVaultMarketUnitStoryResponseChainFromJSONTyped,
  GetVaultMarketUnitStoryResponseChainToJSON,
} from './GetVaultMarketUnitStoryResponseChain.ts';
import {
  GetVaultMarketUnitStoryResponseEvents,
  GetVaultMarketUnitStoryResponseEventsFromJSON,
  GetVaultMarketUnitStoryResponseEventsFromJSONTyped,
  GetVaultMarketUnitStoryResponseEventsToJSON,
} from './GetVaultMarketUnitStoryResponseEvents.ts';
import {
  GetVaultMarketUnitStoryResponseHolder,
  GetVaultMarketUnitStoryResponseHolderFromJSON,
  GetVaultMarketUnitStoryResponseHolderFromJSONTyped,
  GetVaultMarketUnitStoryResponseHolderToJSON,
} from './GetVaultMarketUnitStoryResponseHolder.ts';
import {
  GetVaultMarketUnitStoryResponseStats,
  GetVaultMarketUnitStoryResponseStatsFromJSON,
  GetVaultMarketUnitStoryResponseStatsFromJSONTyped,
  GetVaultMarketUnitStoryResponseStatsToJSON,
} from './GetVaultMarketUnitStoryResponseStats.ts';
import {
  GetVaultMarketUnitStoryResponseUnit,
  GetVaultMarketUnitStoryResponseUnitFromJSON,
  GetVaultMarketUnitStoryResponseUnitFromJSONTyped,
  GetVaultMarketUnitStoryResponseUnitToJSON,
} from './GetVaultMarketUnitStoryResponseUnit.ts';
import {
  ListVaultMarketOpeningItemMark,
  ListVaultMarketOpeningItemMarkFromJSON,
  ListVaultMarketOpeningItemMarkFromJSONTyped,
  ListVaultMarketOpeningItemMarkToJSON,
} from './ListVaultMarketOpeningItemMark.ts';

export interface GetVaultMarketUnitStoryResponse {
  unit: GetVaultMarketUnitStoryResponseUnit;
  holder: GetVaultMarketUnitStoryResponseHolder;
  mark: ListVaultMarketOpeningItemMark;
  /**
   * 'holder' sees everything about their unit; 'public' is the share page.
   */
  viewer: GetVaultMarketUnitStoryResponseViewerEnum;
  /**
   * Anyone with the link can read it (the holder's public vault profile is on).
   */
  shareable: boolean;
  shareUrl: string;
  badges: Array<GetVaultMarketUnitStoryResponseBadgesItem>;
  chain?: GetVaultMarketUnitStoryResponseChain | null;
  stats: GetVaultMarketUnitStoryResponseStats;
  events: Array<GetVaultMarketUnitStoryResponseEvents>;
  marketHref?: string | null;
}

export enum GetVaultMarketUnitStoryResponseViewerEnum {
  Public = 'public',
  Holder = 'holder'
}

export function GetVaultMarketUnitStoryResponseFromJSON(json: any): GetVaultMarketUnitStoryResponse {
  return GetVaultMarketUnitStoryResponseFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unit': GetVaultMarketUnitStoryResponseUnitFromJSON(json['unit']),
    'holder': GetVaultMarketUnitStoryResponseHolderFromJSON(json['holder']),
    'mark': ListVaultMarketOpeningItemMarkFromJSON(json['mark']),
    'viewer': json['viewer'],
    'shareable': json['shareable'],
    'shareUrl': json['shareUrl'],
    'badges': ((json['badges'] as Array<any>).map(GetVaultMarketUnitStoryResponseBadgesItemFromJSON)),
    'chain': !exists(json, 'chain') ? undefined : GetVaultMarketUnitStoryResponseChainFromJSON(json['chain']),
    'stats': GetVaultMarketUnitStoryResponseStatsFromJSON(json['stats']),
    'events': ((json['events'] as Array<any>).map(GetVaultMarketUnitStoryResponseEventsFromJSON)),
    'marketHref': !exists(json, 'marketHref') ? undefined : json['marketHref'],
  };
}

export function GetVaultMarketUnitStoryResponseToJSON(value?: GetVaultMarketUnitStoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unit': GetVaultMarketUnitStoryResponseUnitToJSON(value.unit),
    'holder': GetVaultMarketUnitStoryResponseHolderToJSON(value.holder),
    'mark': ListVaultMarketOpeningItemMarkToJSON(value.mark),
    'viewer': value.viewer,
    'shareable': value.shareable,
    'shareUrl': value.shareUrl,
    'badges': ((value.badges as Array<any>).map(GetVaultMarketUnitStoryResponseBadgesItemToJSON)),
    'chain': GetVaultMarketUnitStoryResponseChainToJSON(value.chain),
    'stats': GetVaultMarketUnitStoryResponseStatsToJSON(value.stats),
    'events': ((value.events as Array<any>).map(GetVaultMarketUnitStoryResponseEventsToJSON)),
    'marketHref': value.marketHref,
  };
}

