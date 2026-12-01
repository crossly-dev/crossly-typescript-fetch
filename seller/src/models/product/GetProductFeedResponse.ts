import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedResponseFormatsItem,
  GetProductFeedResponseFormatsItemFromJSON,
  GetProductFeedResponseFormatsItemFromJSONTyped,
  GetProductFeedResponseFormatsItemToJSON,
} from './GetProductFeedResponseFormatsItem.ts';
import {
  GetProductFeedResponseSnapshots,
  GetProductFeedResponseSnapshotsFromJSON,
  GetProductFeedResponseSnapshotsFromJSONTyped,
  GetProductFeedResponseSnapshotsToJSON,
} from './GetProductFeedResponseSnapshots.ts';
import {
  GetProductFeedResponseStore,
  GetProductFeedResponseStoreFromJSON,
  GetProductFeedResponseStoreFromJSONTyped,
  GetProductFeedResponseStoreToJSON,
} from './GetProductFeedResponseStore.ts';
import {
  ListProductFeedsItemFilters,
  ListProductFeedsItemFiltersFromJSON,
  ListProductFeedsItemFiltersFromJSONTyped,
  ListProductFeedsItemFiltersToJSON,
} from './ListProductFeedsItemFilters.ts';
import {
  ListProductFeedsItemFormatLabels,
  ListProductFeedsItemFormatLabelsFromJSON,
  ListProductFeedsItemFormatLabelsFromJSONTyped,
  ListProductFeedsItemFormatLabelsToJSON,
} from './ListProductFeedsItemFormatLabels.ts';
import {
  ListProductFeedsItemLastStats,
  ListProductFeedsItemLastStatsFromJSON,
  ListProductFeedsItemLastStatsFromJSONTyped,
  ListProductFeedsItemLastStatsToJSON,
} from './ListProductFeedsItemLastStats.ts';
import {
  ListProductFeedsItemSettings,
  ListProductFeedsItemSettingsFromJSON,
  ListProductFeedsItemSettingsFromJSONTyped,
  ListProductFeedsItemSettingsToJSON,
} from './ListProductFeedsItemSettings.ts';

export interface GetProductFeedResponse {
  store: GetProductFeedResponseStore;
  snapshots: Array<GetProductFeedResponseSnapshots>;
  lastFetchedByLabel?: string | null;
  id: string;
  storefrontId?: string | null;
  channel: GetProductFeedResponseChannelEnum;
  channelLabel: string;
  kind: GetProductFeedResponseKindEnum;
  name: string;
  format: GetProductFeedResponseFormatEnum;
  formats: Array<GetProductFeedResponseFormatsItem>;
  formatLabels: ListProductFeedsItemFormatLabels;
  enabled: boolean;
  url: string;
  urls: ListProductFeedsItemFormatLabels;
  destination: string;
  recommendedSchedule: string;
  filters: ListProductFeedsItemFilters;
  settings: ListProductFeedsItemSettings;
  tokenRotatedAt?: string | null;
  /**
   * While the previous URL still answers (a rotation's grace window), its end.
   */
  previousUrlExpiresAt?: string | null;
  lastFetchedAt?: string | null;
  lastFetchedBy?: string | null;
  fetchCount: number;
  lastItemCount?: number | null;
  lastStats?: ListProductFeedsItemLastStats | null;
  createdAt: string;
  updatedAt: string;
}

export enum GetProductFeedResponseChannelEnum {
  Json = 'json',
  Google = 'google',
  Csv = 'csv',
  Tiktok = 'tiktok',
  Meta = 'meta',
  Pinterest = 'pinterest',
  Bing = 'bing',
  Snapchat = 'snapchat',
  Rss = 'rss'
}/**
*/
export enum GetProductFeedResponseKindEnum {
  Marketplace = 'marketplace',
  Generic = 'generic'
}/**
*/
export enum GetProductFeedResponseFormatEnum {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function GetProductFeedResponseFromJSON(json: any): GetProductFeedResponse {
  return GetProductFeedResponseFromJSONTyped(json, false);
}

export function GetProductFeedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': GetProductFeedResponseStoreFromJSON(json['store']),
    'snapshots': ((json['snapshots'] as Array<any>).map(GetProductFeedResponseSnapshotsFromJSON)),
    'lastFetchedByLabel': !exists(json, 'lastFetchedByLabel') ? undefined : json['lastFetchedByLabel'],
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'channel': json['channel'],
    'channelLabel': json['channelLabel'],
    'kind': json['kind'],
    'name': json['name'],
    'format': json['format'],
    'formats': ((json['formats'] as Array<any>).map(GetProductFeedResponseFormatsItemFromJSON)),
    'formatLabels': ListProductFeedsItemFormatLabelsFromJSON(json['formatLabels']),
    'enabled': json['enabled'],
    'url': json['url'],
    'urls': ListProductFeedsItemFormatLabelsFromJSON(json['urls']),
    'destination': json['destination'],
    'recommendedSchedule': json['recommendedSchedule'],
    'filters': ListProductFeedsItemFiltersFromJSON(json['filters']),
    'settings': ListProductFeedsItemSettingsFromJSON(json['settings']),
    'tokenRotatedAt': !exists(json, 'tokenRotatedAt') ? undefined : json['tokenRotatedAt'],
    'previousUrlExpiresAt': !exists(json, 'previousUrlExpiresAt') ? undefined : json['previousUrlExpiresAt'],
    'lastFetchedAt': !exists(json, 'lastFetchedAt') ? undefined : json['lastFetchedAt'],
    'lastFetchedBy': !exists(json, 'lastFetchedBy') ? undefined : json['lastFetchedBy'],
    'fetchCount': json['fetchCount'],
    'lastItemCount': !exists(json, 'lastItemCount') ? undefined : json['lastItemCount'],
    'lastStats': !exists(json, 'lastStats') ? undefined : ListProductFeedsItemLastStatsFromJSON(json['lastStats']),
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetProductFeedResponseToJSON(value?: GetProductFeedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': GetProductFeedResponseStoreToJSON(value.store),
    'snapshots': ((value.snapshots as Array<any>).map(GetProductFeedResponseSnapshotsToJSON)),
    'lastFetchedByLabel': value.lastFetchedByLabel,
    'id': value.id,
    'storefrontId': value.storefrontId,
    'channel': value.channel,
    'channelLabel': value.channelLabel,
    'kind': value.kind,
    'name': value.name,
    'format': value.format,
    'formats': ((value.formats as Array<any>).map(GetProductFeedResponseFormatsItemToJSON)),
    'formatLabels': ListProductFeedsItemFormatLabelsToJSON(value.formatLabels),
    'enabled': value.enabled,
    'url': value.url,
    'urls': ListProductFeedsItemFormatLabelsToJSON(value.urls),
    'destination': value.destination,
    'recommendedSchedule': value.recommendedSchedule,
    'filters': ListProductFeedsItemFiltersToJSON(value.filters),
    'settings': ListProductFeedsItemSettingsToJSON(value.settings),
    'tokenRotatedAt': value.tokenRotatedAt,
    'previousUrlExpiresAt': value.previousUrlExpiresAt,
    'lastFetchedAt': value.lastFetchedAt,
    'lastFetchedBy': value.lastFetchedBy,
    'fetchCount': value.fetchCount,
    'lastItemCount': value.lastItemCount,
    'lastStats': ListProductFeedsItemLastStatsToJSON(value.lastStats),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

