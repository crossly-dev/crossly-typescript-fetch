import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropResponseDataDropConfig,
  CreateBrandingDropResponseDataDropConfigFromJSON,
  CreateBrandingDropResponseDataDropConfigFromJSONTyped,
  CreateBrandingDropResponseDataDropConfigToJSON,
} from './CreateBrandingDropResponseDataDropConfig.ts';
import {
  ListBrandingDropsItemCounts,
  ListBrandingDropsItemCountsFromJSON,
  ListBrandingDropsItemCountsFromJSONTyped,
  ListBrandingDropsItemCountsToJSON,
} from './ListBrandingDropsItemCounts.ts';
import {
  ListBrandingDropsItemLinkedGroupBuy,
  ListBrandingDropsItemLinkedGroupBuyFromJSON,
  ListBrandingDropsItemLinkedGroupBuyFromJSONTyped,
  ListBrandingDropsItemLinkedGroupBuyToJSON,
} from './ListBrandingDropsItemLinkedGroupBuy.ts';

export interface CreateBrandingDropResponseDataDrop {
  id: string;
  name: string;
  description?: string | null;
  coverImageUrl?: string | null;
  storefrontId?: string | null;
  status: string;
  phase: CreateBrandingDropResponseDataDropPhaseEnum;
  format: string;
  placements: Array<string>;
  announceAt?: string | null;
  countdownAt?: string | null;
  dropAt: string;
  endsAt?: string | null;
  pausedAt?: string | null;
  timezone?: string | null;
  liveStreamId?: string | null;
  eventId?: string | null;
  spatialDropId?: string | null;
  featuredStatus?: string | null;
  partnerId?: string | null;
  reviewNote?: string | null;
  config: CreateBrandingDropResponseDataDropConfig;
  waves: Array<{ [key: string]: any; }>;
  counts: ListBrandingDropsItemCounts;
  /**
   * Units on offer now (released waves, else the format's units), null = the listings' stock.
   */
  unitsAvailable?: number | null;
  /**
   * The dutch price right now, else the configured price.
   */
  currentPriceCents?: number | null;
  href: string;
  linkedGroupBuy?: ListBrandingDropsItemLinkedGroupBuy | null;
  /**
   * E5: the drop's Crossly listings with their stock now; only set by getSellerDrop.
   */
  restockListings?: Array<{ [key: string]: any; }> | null;
  /**
   * Drop everywhere: the other marketplaces the drop releases on (config.release.platforms).
   */
  releasePlatforms: Array<string>;
  /**
   * Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop.
   */
  releases?: Array<{ [key: string]: any; }> | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateBrandingDropResponseDataDropPhaseEnum {
  Live = 'live',
  Paused = 'paused',
  Over = 'over',
  Hidden = 'hidden',
  Announced = 'announced',
  Countdown = 'countdown'
}

export function CreateBrandingDropResponseDataDropFromJSON(json: any): CreateBrandingDropResponseDataDrop {
  return CreateBrandingDropResponseDataDropFromJSONTyped(json, false);
}

export function CreateBrandingDropResponseDataDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponseDataDrop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'status': json['status'],
    'phase': json['phase'],
    'format': json['format'],
    'placements': json['placements'],
    'announceAt': !exists(json, 'announceAt') ? undefined : json['announceAt'],
    'countdownAt': !exists(json, 'countdownAt') ? undefined : json['countdownAt'],
    'dropAt': json['dropAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'pausedAt': !exists(json, 'pausedAt') ? undefined : json['pausedAt'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'eventId': !exists(json, 'eventId') ? undefined : json['eventId'],
    'spatialDropId': !exists(json, 'spatialDropId') ? undefined : json['spatialDropId'],
    'featuredStatus': !exists(json, 'featuredStatus') ? undefined : json['featuredStatus'],
    'partnerId': !exists(json, 'partnerId') ? undefined : json['partnerId'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'config': CreateBrandingDropResponseDataDropConfigFromJSON(json['config']),
    'waves': json['waves'],
    'counts': ListBrandingDropsItemCountsFromJSON(json['counts']),
    'unitsAvailable': !exists(json, 'unitsAvailable') ? undefined : json['unitsAvailable'],
    'currentPriceCents': !exists(json, 'currentPriceCents') ? undefined : json['currentPriceCents'],
    'href': json['href'],
    'linkedGroupBuy': !exists(json, 'linkedGroupBuy') ? undefined : ListBrandingDropsItemLinkedGroupBuyFromJSON(json['linkedGroupBuy']),
    'restockListings': !exists(json, 'restockListings') ? undefined : json['restockListings'],
    'releasePlatforms': json['releasePlatforms'],
    'releases': !exists(json, 'releases') ? undefined : json['releases'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateBrandingDropResponseDataDropToJSON(value?: CreateBrandingDropResponseDataDrop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'storefrontId': value.storefrontId,
    'status': value.status,
    'phase': value.phase,
    'format': value.format,
    'placements': value.placements,
    'announceAt': value.announceAt,
    'countdownAt': value.countdownAt,
    'dropAt': value.dropAt,
    'endsAt': value.endsAt,
    'pausedAt': value.pausedAt,
    'timezone': value.timezone,
    'liveStreamId': value.liveStreamId,
    'eventId': value.eventId,
    'spatialDropId': value.spatialDropId,
    'featuredStatus': value.featuredStatus,
    'partnerId': value.partnerId,
    'reviewNote': value.reviewNote,
    'config': CreateBrandingDropResponseDataDropConfigToJSON(value.config),
    'waves': value.waves,
    'counts': ListBrandingDropsItemCountsToJSON(value.counts),
    'unitsAvailable': value.unitsAvailable,
    'currentPriceCents': value.currentPriceCents,
    'href': value.href,
    'linkedGroupBuy': ListBrandingDropsItemLinkedGroupBuyToJSON(value.linkedGroupBuy),
    'restockListings': value.restockListings,
    'releasePlatforms': value.releasePlatforms,
    'releases': value.releases,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

