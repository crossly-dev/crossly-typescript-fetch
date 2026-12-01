import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductFeedCopyResponseCreatedFormatsItem,
  CreateProductFeedCopyResponseCreatedFormatsItemFromJSON,
  CreateProductFeedCopyResponseCreatedFormatsItemFromJSONTyped,
  CreateProductFeedCopyResponseCreatedFormatsItemToJSON,
} from './CreateProductFeedCopyResponseCreatedFormatsItem.ts';
import {
  CreateProductFeedCopyResponseCreatedLastStats,
  CreateProductFeedCopyResponseCreatedLastStatsFromJSON,
  CreateProductFeedCopyResponseCreatedLastStatsFromJSONTyped,
  CreateProductFeedCopyResponseCreatedLastStatsToJSON,
} from './CreateProductFeedCopyResponseCreatedLastStats.ts';
import {
  CreateProductFeedCopyResponseCreatedSettings,
  CreateProductFeedCopyResponseCreatedSettingsFromJSON,
  CreateProductFeedCopyResponseCreatedSettingsFromJSONTyped,
  CreateProductFeedCopyResponseCreatedSettingsToJSON,
} from './CreateProductFeedCopyResponseCreatedSettings.ts';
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

export interface CreateProductFeedCopyResponseCreated {
  id: string;
  storefrontId?: string | null;
  channel: CreateProductFeedCopyResponseCreatedChannelEnum;
  channelLabel: string;
  kind: CreateProductFeedCopyResponseCreatedKindEnum;
  name: string;
  format: CreateProductFeedCopyResponseCreatedFormatEnum;
  formats: Array<CreateProductFeedCopyResponseCreatedFormatsItem>;
  formatLabels: ListProductFeedsItemFormatLabels;
  enabled: boolean;
  url: string;
  urls: ListProductFeedsItemFormatLabels;
  destination: string;
  recommendedSchedule: string;
  filters: ListProductFeedsItemFilters;
  settings: CreateProductFeedCopyResponseCreatedSettings;
  tokenRotatedAt?: string | null;
  /**
   * While the previous URL still answers (a rotation's grace window), its end.
   */
  previousUrlExpiresAt?: string | null;
  lastFetchedAt?: string | null;
  lastFetchedBy?: string | null;
  fetchCount: number;
  lastItemCount?: number | null;
  lastStats?: CreateProductFeedCopyResponseCreatedLastStats | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateProductFeedCopyResponseCreatedChannelEnum {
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
export enum CreateProductFeedCopyResponseCreatedKindEnum {
  Marketplace = 'marketplace',
  Generic = 'generic'
}/**
*/
export enum CreateProductFeedCopyResponseCreatedFormatEnum {
  Json = 'json',
  Csv = 'csv',
  Xml = 'xml',
  Tsv = 'tsv',
  Atom = 'atom'
}

export function CreateProductFeedCopyResponseCreatedFromJSON(json: any): CreateProductFeedCopyResponseCreated {
  return CreateProductFeedCopyResponseCreatedFromJSONTyped(json, false);
}

export function CreateProductFeedCopyResponseCreatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'channel': json['channel'],
    'channelLabel': json['channelLabel'],
    'kind': json['kind'],
    'name': json['name'],
    'format': json['format'],
    'formats': ((json['formats'] as Array<any>).map(CreateProductFeedCopyResponseCreatedFormatsItemFromJSON)),
    'formatLabels': ListProductFeedsItemFormatLabelsFromJSON(json['formatLabels']),
    'enabled': json['enabled'],
    'url': json['url'],
    'urls': ListProductFeedsItemFormatLabelsFromJSON(json['urls']),
    'destination': json['destination'],
    'recommendedSchedule': json['recommendedSchedule'],
    'filters': ListProductFeedsItemFiltersFromJSON(json['filters']),
    'settings': CreateProductFeedCopyResponseCreatedSettingsFromJSON(json['settings']),
    'tokenRotatedAt': !exists(json, 'tokenRotatedAt') ? undefined : json['tokenRotatedAt'],
    'previousUrlExpiresAt': !exists(json, 'previousUrlExpiresAt') ? undefined : json['previousUrlExpiresAt'],
    'lastFetchedAt': !exists(json, 'lastFetchedAt') ? undefined : json['lastFetchedAt'],
    'lastFetchedBy': !exists(json, 'lastFetchedBy') ? undefined : json['lastFetchedBy'],
    'fetchCount': json['fetchCount'],
    'lastItemCount': !exists(json, 'lastItemCount') ? undefined : json['lastItemCount'],
    'lastStats': !exists(json, 'lastStats') ? undefined : CreateProductFeedCopyResponseCreatedLastStatsFromJSON(json['lastStats']),
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateProductFeedCopyResponseCreatedToJSON(value?: CreateProductFeedCopyResponseCreated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'channel': value.channel,
    'channelLabel': value.channelLabel,
    'kind': value.kind,
    'name': value.name,
    'format': value.format,
    'formats': ((value.formats as Array<any>).map(CreateProductFeedCopyResponseCreatedFormatsItemToJSON)),
    'formatLabels': ListProductFeedsItemFormatLabelsToJSON(value.formatLabels),
    'enabled': value.enabled,
    'url': value.url,
    'urls': ListProductFeedsItemFormatLabelsToJSON(value.urls),
    'destination': value.destination,
    'recommendedSchedule': value.recommendedSchedule,
    'filters': ListProductFeedsItemFiltersToJSON(value.filters),
    'settings': CreateProductFeedCopyResponseCreatedSettingsToJSON(value.settings),
    'tokenRotatedAt': value.tokenRotatedAt,
    'previousUrlExpiresAt': value.previousUrlExpiresAt,
    'lastFetchedAt': value.lastFetchedAt,
    'lastFetchedBy': value.lastFetchedBy,
    'fetchCount': value.fetchCount,
    'lastItemCount': value.lastItemCount,
    'lastStats': CreateProductFeedCopyResponseCreatedLastStatsToJSON(value.lastStats),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

