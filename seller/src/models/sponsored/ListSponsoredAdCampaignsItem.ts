import { exists, mapValues } from '../../runtime.ts';
import {
  ListSponsoredAdCampaignsItemPlacementsItem,
  ListSponsoredAdCampaignsItemPlacementsItemFromJSON,
  ListSponsoredAdCampaignsItemPlacementsItemFromJSONTyped,
  ListSponsoredAdCampaignsItemPlacementsItemToJSON,
} from './ListSponsoredAdCampaignsItemPlacementsItem.ts';
import {
  SponsoredAdCampaignResponseDataPacing,
  SponsoredAdCampaignResponseDataPacingFromJSON,
  SponsoredAdCampaignResponseDataPacingFromJSONTyped,
  SponsoredAdCampaignResponseDataPacingToJSON,
} from '../common/SponsoredAdCampaignResponseDataPacing.ts';
import {
  SponsoredAdCampaignResponseDataStats,
  SponsoredAdCampaignResponseDataStatsFromJSON,
  SponsoredAdCampaignResponseDataStatsFromJSONTyped,
  SponsoredAdCampaignResponseDataStatsToJSON,
} from '../common/SponsoredAdCampaignResponseDataStats.ts';

export interface ListSponsoredAdCampaignsItem {
  id: string;
  name: string;
  status: ListSponsoredAdCampaignsItemStatusEnum;
  statusReason?: string | null;
  pacing: SponsoredAdCampaignResponseDataPacing;
  dailyBudgetCents: number;
  totalBudgetCents?: number | null;
  spentTotalCents: number;
  defaultBidCents: number;
  bidStrategy: ListSponsoredAdCampaignsItemBidStrategyEnum;
  startsAt?: string | null;
  endsAt?: string | null;
  placements: Array<ListSponsoredAdCampaignsItemPlacementsItem>;
  goal: ListSponsoredAdCampaignsItemGoalEnum;
  targetCategories: Array<string>;
  targetRegions: Array<string>;
  targetDevices: Array<string>;
  targetType: ListSponsoredAdCampaignsItemTargetTypeEnum;
  targetCatalogId?: string | null;
  listingCount: number;
  stats: SponsoredAdCampaignResponseDataStats;
  createdAt: string;
  updatedAt: string;
}

export enum ListSponsoredAdCampaignsItemStatusEnum {
  Active = 'active',
  Draft = 'draft',
  Paused = 'paused',
  Ended = 'ended',
  OutOfBudget = 'out_of_budget'
}/**
*/
export enum ListSponsoredAdCampaignsItemBidStrategyEnum {
  Manual = 'manual',
  Auto = 'auto'
}/**
*/
export enum ListSponsoredAdCampaignsItemGoalEnum {
  Sales = 'sales',
  Visits = 'visits'
}/**
*/
export enum ListSponsoredAdCampaignsItemTargetTypeEnum {
  Listings = 'listings',
  WholesaleCatalog = 'wholesale_catalog'
}

export function ListSponsoredAdCampaignsItemFromJSON(json: any): ListSponsoredAdCampaignsItem {
  return ListSponsoredAdCampaignsItemFromJSONTyped(json, false);
}

export function ListSponsoredAdCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdCampaignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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
    'placements': ((json['placements'] as Array<any>).map(ListSponsoredAdCampaignsItemPlacementsItemFromJSON)),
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

export function ListSponsoredAdCampaignsItemToJSON(value?: ListSponsoredAdCampaignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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
    'placements': ((value.placements as Array<any>).map(ListSponsoredAdCampaignsItemPlacementsItemToJSON)),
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

