import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropPublishResponseDataConfig,
  CreateBrandingDropPublishResponseDataConfigFromJSON,
  CreateBrandingDropPublishResponseDataConfigFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigToJSON,
} from './CreateBrandingDropPublishResponseDataConfig.ts';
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
import {
  ListBrandingDropsItemReleases,
  ListBrandingDropsItemReleasesFromJSON,
  ListBrandingDropsItemReleasesFromJSONTyped,
  ListBrandingDropsItemReleasesToJSON,
} from './ListBrandingDropsItemReleases.ts';
import {
  ListBrandingDropsItemRestockListings,
  ListBrandingDropsItemRestockListingsFromJSON,
  ListBrandingDropsItemRestockListingsFromJSONTyped,
  ListBrandingDropsItemRestockListingsToJSON,
} from './ListBrandingDropsItemRestockListings.ts';
import {
  ListBrandingDropsItemWaves,
  ListBrandingDropsItemWavesFromJSON,
  ListBrandingDropsItemWavesFromJSONTyped,
  ListBrandingDropsItemWavesToJSON,
} from './ListBrandingDropsItemWaves.ts';

export interface CreateBrandingDropPublishResponseData {
  id: string;
  name: string;
  description?: string | null;
  coverImageUrl?: string | null;
  storefrontId?: string | null;
  status: string;
  phase: CreateBrandingDropPublishResponseDataPhaseEnum;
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
  config: CreateBrandingDropPublishResponseDataConfig;
  waves: Array<ListBrandingDropsItemWaves>;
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
  restockListings?: Array<ListBrandingDropsItemRestockListings> | null;
  /**
   * Drop everywhere: the other marketplaces the drop releases on (config.release.platforms).
   */
  releasePlatforms: Array<string>;
  /**
   * Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop.
   */
  releases?: Array<ListBrandingDropsItemReleases> | null;
  createdAt: string;
  updatedAt: string;
}

export enum CreateBrandingDropPublishResponseDataPhaseEnum {
  Live = 'live',
  Paused = 'paused',
  Over = 'over',
  Hidden = 'hidden',
  Announced = 'announced',
  Countdown = 'countdown'
}

export function CreateBrandingDropPublishResponseDataFromJSON(json: any): CreateBrandingDropPublishResponseData {
  return CreateBrandingDropPublishResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseData {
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
    'config': CreateBrandingDropPublishResponseDataConfigFromJSON(json['config']),
    'waves': ((json['waves'] as Array<any>).map(ListBrandingDropsItemWavesFromJSON)),
    'counts': ListBrandingDropsItemCountsFromJSON(json['counts']),
    'unitsAvailable': !exists(json, 'unitsAvailable') ? undefined : json['unitsAvailable'],
    'currentPriceCents': !exists(json, 'currentPriceCents') ? undefined : json['currentPriceCents'],
    'href': json['href'],
    'linkedGroupBuy': !exists(json, 'linkedGroupBuy') ? undefined : ListBrandingDropsItemLinkedGroupBuyFromJSON(json['linkedGroupBuy']),
    'restockListings': !exists(json, 'restockListings') ? undefined : (json['restockListings'] === null ? null : (json['restockListings'] as Array<any>).map(ListBrandingDropsItemRestockListingsFromJSON)),
    'releasePlatforms': json['releasePlatforms'],
    'releases': !exists(json, 'releases') ? undefined : (json['releases'] === null ? null : (json['releases'] as Array<any>).map(ListBrandingDropsItemReleasesFromJSON)),
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function CreateBrandingDropPublishResponseDataToJSON(value?: CreateBrandingDropPublishResponseData | null): any {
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
    'config': CreateBrandingDropPublishResponseDataConfigToJSON(value.config),
    'waves': ((value.waves as Array<any>).map(ListBrandingDropsItemWavesToJSON)),
    'counts': ListBrandingDropsItemCountsToJSON(value.counts),
    'unitsAvailable': value.unitsAvailable,
    'currentPriceCents': value.currentPriceCents,
    'href': value.href,
    'linkedGroupBuy': ListBrandingDropsItemLinkedGroupBuyToJSON(value.linkedGroupBuy),
    'restockListings': value.restockListings === undefined ? undefined : (value.restockListings === null ? null : (value.restockListings as Array<any>).map(ListBrandingDropsItemRestockListingsToJSON)),
    'releasePlatforms': value.releasePlatforms,
    'releases': value.releases === undefined ? undefined : (value.releases === null ? null : (value.releases as Array<any>).map(ListBrandingDropsItemReleasesToJSON)),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

