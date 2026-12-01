import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketWatchlistItemSparkline,
  ListBuyerVaultMarketWatchlistItemSparklineFromJSON,
  ListBuyerVaultMarketWatchlistItemSparklineFromJSONTyped,
  ListBuyerVaultMarketWatchlistItemSparklineToJSON,
} from './ListBuyerVaultMarketWatchlistItemSparkline.ts';

export interface ListBuyerVaultMarketWatchlistItem {
  addedAt: string;
  markQuality?: ListBuyerVaultMarketWatchlistItemMarkQualityEnum;
  markCents: number;
  day: string;
  change24hBps?: number | null;
  change7dBps?: number | null;
  sparkline: Array<ListBuyerVaultMarketWatchlistItemSparkline>;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
  bookKey: string;
}

export enum ListBuyerVaultMarketWatchlistItemMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function ListBuyerVaultMarketWatchlistItemFromJSON(json: any): ListBuyerVaultMarketWatchlistItem {
  return ListBuyerVaultMarketWatchlistItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketWatchlistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketWatchlistItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'addedAt': json['addedAt'],
    'markQuality': !exists(json, 'markQuality') ? undefined : json['markQuality'],
    'markCents': json['markCents'],
    'day': json['day'],
    'change24hBps': !exists(json, 'change24hBps') ? undefined : json['change24hBps'],
    'change7dBps': !exists(json, 'change7dBps') ? undefined : json['change7dBps'],
    'sparkline': ((json['sparkline'] as Array<any>).map(ListBuyerVaultMarketWatchlistItemSparklineFromJSON)),
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'bookKey': json['bookKey'],
  };
}

export function ListBuyerVaultMarketWatchlistItemToJSON(value?: ListBuyerVaultMarketWatchlistItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'addedAt': value.addedAt,
    'markQuality': value.markQuality,
    'markCents': value.markCents,
    'day': value.day,
    'change24hBps': value.change24hBps,
    'change7dBps': value.change7dBps,
    'sparkline': ((value.sparkline as Array<any>).map(ListBuyerVaultMarketWatchlistItemSparklineToJSON)),
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
    'bookKey': value.bookKey,
  };
}

