import { exists, mapValues } from '../../runtime.ts';
import {
  SponsoredAdCampaignResponseDataCatalogs,
  SponsoredAdCampaignResponseDataCatalogsFromJSON,
  SponsoredAdCampaignResponseDataCatalogsFromJSONTyped,
  SponsoredAdCampaignResponseDataCatalogsToJSON,
} from './SponsoredAdCampaignResponseDataCatalogs.ts';
import {
  SponsoredAdCampaignResponseDataKeywords,
  SponsoredAdCampaignResponseDataKeywordsFromJSON,
  SponsoredAdCampaignResponseDataKeywordsFromJSONTyped,
  SponsoredAdCampaignResponseDataKeywordsToJSON,
} from './SponsoredAdCampaignResponseDataKeywords.ts';
import {
  SponsoredAdCampaignResponseDataListings,
  SponsoredAdCampaignResponseDataListingsFromJSON,
  SponsoredAdCampaignResponseDataListingsFromJSONTyped,
  SponsoredAdCampaignResponseDataListingsToJSON,
} from './SponsoredAdCampaignResponseDataListings.ts';
import {
  SponsoredAdCampaignResponseDataPacing,
  SponsoredAdCampaignResponseDataPacingFromJSON,
  SponsoredAdCampaignResponseDataPacingFromJSONTyped,
  SponsoredAdCampaignResponseDataPacingToJSON,
} from './SponsoredAdCampaignResponseDataPacing.ts';
import {
  SponsoredAdCampaignResponseDataPlacementsItem,
  SponsoredAdCampaignResponseDataPlacementsItemFromJSON,
  SponsoredAdCampaignResponseDataPlacementsItemFromJSONTyped,
  SponsoredAdCampaignResponseDataPlacementsItemToJSON,
} from './SponsoredAdCampaignResponseDataPlacementsItem.ts';
import {
  SponsoredAdCampaignResponseDataStats,
  SponsoredAdCampaignResponseDataStatsFromJSON,
  SponsoredAdCampaignResponseDataStatsFromJSONTyped,
  SponsoredAdCampaignResponseDataStatsToJSON,
} from './SponsoredAdCampaignResponseDataStats.ts';
import {
  SponsoredAdCampaignResponseDataWorldTargets,
  SponsoredAdCampaignResponseDataWorldTargetsFromJSON,
  SponsoredAdCampaignResponseDataWorldTargetsFromJSONTyped,
  SponsoredAdCampaignResponseDataWorldTargetsToJSON,
} from './SponsoredAdCampaignResponseDataWorldTargets.ts';

export interface SponsoredAdCampaignResponseData {
  catalogs: Array<SponsoredAdCampaignResponseDataCatalogs>;
  listings: Array<SponsoredAdCampaignResponseDataListings>;
  keywords: Array<SponsoredAdCampaignResponseDataKeywords>;
  worldTargets: Array<SponsoredAdCampaignResponseDataWorldTargets>;
  id: string;
  name: string;
  status: SponsoredAdCampaignResponseDataStatusEnum;
  statusReason?: string | null;
  pacing: SponsoredAdCampaignResponseDataPacing;
  dailyBudgetCents: number;
  totalBudgetCents?: number | null;
  spentTotalCents: number;
  defaultBidCents: number;
  bidStrategy: SponsoredAdCampaignResponseDataBidStrategyEnum;
  startsAt?: string | null;
  endsAt?: string | null;
  placements: Array<SponsoredAdCampaignResponseDataPlacementsItem>;
  goal: SponsoredAdCampaignResponseDataGoalEnum;
  targetCategories: Array<string>;
  targetRegions: Array<string>;
  targetDevices: Array<string>;
  targetType: SponsoredAdCampaignResponseDataTargetTypeEnum;
  targetCatalogId?: string | null;
  listingCount: number;
  stats: SponsoredAdCampaignResponseDataStats;
  createdAt: string;
  updatedAt: string;
}

export enum SponsoredAdCampaignResponseDataStatusEnum {
  Active = 'active',
  Draft = 'draft',
  Paused = 'paused',
  Ended = 'ended',
  OutOfBudget = 'out_of_budget'
}/**
*/
export enum SponsoredAdCampaignResponseDataBidStrategyEnum {
  Manual = 'manual',
  Auto = 'auto'
}/**
*/
export enum SponsoredAdCampaignResponseDataGoalEnum {
  Sales = 'sales',
  Visits = 'visits'
}/**
*/
export enum SponsoredAdCampaignResponseDataTargetTypeEnum {
  Listings = 'listings',
  WholesaleCatalog = 'wholesale_catalog'
}

export function SponsoredAdCampaignResponseDataFromJSON(json: any): SponsoredAdCampaignResponseData {
  return SponsoredAdCampaignResponseDataFromJSONTyped(json, false);
}

export function SponsoredAdCampaignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): SponsoredAdCampaignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'catalogs': ((json['catalogs'] as Array<any>).map(SponsoredAdCampaignResponseDataCatalogsFromJSON)),
    'listings': ((json['listings'] as Array<any>).map(SponsoredAdCampaignResponseDataListingsFromJSON)),
    'keywords': ((json['keywords'] as Array<any>).map(SponsoredAdCampaignResponseDataKeywordsFromJSON)),
    'worldTargets': ((json['worldTargets'] as Array<any>).map(SponsoredAdCampaignResponseDataWorldTargetsFromJSON)),
    'id': json['id'],
    'name': json['name'],
    'status': json['status'],
    'statusReason': !exists(json, 'statusReason') ? undefined : json['statusReason'],
    'pacing': SponsoredAdCampaignResponseDataPacingFromJSON(json['pacing']),
    'dailyBudgetCents': json['dailyBudgetCents'],
    'totalBudgetCents': !exists(json, 'totalBudgetCents') ? undefined : json['totalBudgetCents'],
    'spentTotalCents': json['spentTotalCents'],
    'defaultBidCents': json['defaultBidCents'],
    'bidStrategy': json['bidStrategy'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'placements': ((json['placements'] as Array<any>).map(SponsoredAdCampaignResponseDataPlacementsItemFromJSON)),
    'goal': json['goal'],
    'targetCategories': json['targetCategories'],
    'targetRegions': json['targetRegions'],
    'targetDevices': json['targetDevices'],
    'targetType': json['targetType'],
    'targetCatalogId': !exists(json, 'targetCatalogId') ? undefined : json['targetCatalogId'],
    'listingCount': json['listingCount'],
    'stats': SponsoredAdCampaignResponseDataStatsFromJSON(json['stats']),
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function SponsoredAdCampaignResponseDataToJSON(value?: SponsoredAdCampaignResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'catalogs': ((value.catalogs as Array<any>).map(SponsoredAdCampaignResponseDataCatalogsToJSON)),
    'listings': ((value.listings as Array<any>).map(SponsoredAdCampaignResponseDataListingsToJSON)),
    'keywords': ((value.keywords as Array<any>).map(SponsoredAdCampaignResponseDataKeywordsToJSON)),
    'worldTargets': ((value.worldTargets as Array<any>).map(SponsoredAdCampaignResponseDataWorldTargetsToJSON)),
    'id': value.id,
    'name': value.name,
    'status': value.status,
    'statusReason': value.statusReason,
    'pacing': SponsoredAdCampaignResponseDataPacingToJSON(value.pacing),
    'dailyBudgetCents': value.dailyBudgetCents,
    'totalBudgetCents': value.totalBudgetCents,
    'spentTotalCents': value.spentTotalCents,
    'defaultBidCents': value.defaultBidCents,
    'bidStrategy': value.bidStrategy,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'placements': ((value.placements as Array<any>).map(SponsoredAdCampaignResponseDataPlacementsItemToJSON)),
    'goal': value.goal,
    'targetCategories': value.targetCategories,
    'targetRegions': value.targetRegions,
    'targetDevices': value.targetDevices,
    'targetType': value.targetType,
    'targetCatalogId': value.targetCatalogId,
    'listingCount': value.listingCount,
    'stats': SponsoredAdCampaignResponseDataStatsToJSON(value.stats),
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

