import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSponsoredAdCampaignRequestKeywords,
  CreateSponsoredAdCampaignRequestKeywordsFromJSON,
  CreateSponsoredAdCampaignRequestKeywordsFromJSONTyped,
  CreateSponsoredAdCampaignRequestKeywordsToJSON,
} from './CreateSponsoredAdCampaignRequestKeywords.ts';
import {
  CreateSponsoredAdCampaignRequestListings,
  CreateSponsoredAdCampaignRequestListingsFromJSON,
  CreateSponsoredAdCampaignRequestListingsFromJSONTyped,
  CreateSponsoredAdCampaignRequestListingsToJSON,
} from './CreateSponsoredAdCampaignRequestListings.ts';
import {
  CreateSponsoredAdCampaignRequestPlacementsItem,
  CreateSponsoredAdCampaignRequestPlacementsItemFromJSON,
  CreateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped,
  CreateSponsoredAdCampaignRequestPlacementsItemToJSON,
} from './CreateSponsoredAdCampaignRequestPlacementsItem.ts';
import {
  CreateSponsoredAdCampaignRequestTargetDevicesItem,
  CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSON,
  CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped,
  CreateSponsoredAdCampaignRequestTargetDevicesItemToJSON,
} from './CreateSponsoredAdCampaignRequestTargetDevicesItem.ts';
import {
  CreateSponsoredAdCampaignRequestWorldTargets,
  CreateSponsoredAdCampaignRequestWorldTargetsFromJSON,
  CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped,
  CreateSponsoredAdCampaignRequestWorldTargetsToJSON,
} from './CreateSponsoredAdCampaignRequestWorldTargets.ts';

export interface CreateSponsoredAdCampaignRequest {
  name: string;
  goal?: CreateSponsoredAdCampaignRequestGoalEnum;
  dailyBudgetCents: number;
  totalBudgetCents?: number | null;
  defaultBidCents: number;
  bidStrategy?: CreateSponsoredAdCampaignRequestBidStrategyEnum;
  startsAt?: Date | null;
  endsAt?: Date | null;
  placements?: Array<CreateSponsoredAdCampaignRequestPlacementsItem>;
  targetCategories?: Array<string>;
  targetRegions?: Array<string>;
  targetDevices?: Array<CreateSponsoredAdCampaignRequestTargetDevicesItem>;
  listings?: Array<CreateSponsoredAdCampaignRequestListings>;
  keywords?: Array<CreateSponsoredAdCampaignRequestKeywords>;
  worldTargets?: Array<CreateSponsoredAdCampaignRequestWorldTargets>;
  targetType?: CreateSponsoredAdCampaignRequestTargetTypeEnum;
  targetCatalogId?: string | null;
  status?: CreateSponsoredAdCampaignRequestStatusEnum;
}

export enum CreateSponsoredAdCampaignRequestGoalEnum {
  Sales = 'sales',
  Visits = 'visits'
}/**
*/
export enum CreateSponsoredAdCampaignRequestBidStrategyEnum {
  Manual = 'manual',
  Auto = 'auto'
}/**
*/
export enum CreateSponsoredAdCampaignRequestTargetTypeEnum {
  Listings = 'listings',
  WholesaleCatalog = 'wholesale_catalog'
}/**
*/
export enum CreateSponsoredAdCampaignRequestStatusEnum {
  Active = 'active',
  Draft = 'draft'
}

export function CreateSponsoredAdCampaignRequestFromJSON(json: any): CreateSponsoredAdCampaignRequest {
  return CreateSponsoredAdCampaignRequestFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'goal': !exists(json, 'goal') ? undefined : json['goal'],
    'dailyBudgetCents': json['dailyBudgetCents'],
    'totalBudgetCents': !exists(json, 'totalBudgetCents') ? undefined : json['totalBudgetCents'],
    'defaultBidCents': json['defaultBidCents'],
    'bidStrategy': !exists(json, 'bidStrategy') ? undefined : json['bidStrategy'],
    'startsAt': !exists(json, 'startsAt') ? undefined : (json['startsAt'] === null ? null : new Date(json['startsAt'])),
    'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
    'placements': !exists(json, 'placements') ? undefined : ((json['placements'] as Array<any>).map(CreateSponsoredAdCampaignRequestPlacementsItemFromJSON)),
    'targetCategories': !exists(json, 'targetCategories') ? undefined : json['targetCategories'],
    'targetRegions': !exists(json, 'targetRegions') ? undefined : json['targetRegions'],
    'targetDevices': !exists(json, 'targetDevices') ? undefined : ((json['targetDevices'] as Array<any>).map(CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSON)),
    'listings': !exists(json, 'listings') ? undefined : ((json['listings'] as Array<any>).map(CreateSponsoredAdCampaignRequestListingsFromJSON)),
    'keywords': !exists(json, 'keywords') ? undefined : ((json['keywords'] as Array<any>).map(CreateSponsoredAdCampaignRequestKeywordsFromJSON)),
    'worldTargets': !exists(json, 'worldTargets') ? undefined : ((json['worldTargets'] as Array<any>).map(CreateSponsoredAdCampaignRequestWorldTargetsFromJSON)),
    'targetType': !exists(json, 'targetType') ? undefined : json['targetType'],
    'targetCatalogId': !exists(json, 'targetCatalogId') ? undefined : json['targetCatalogId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreateSponsoredAdCampaignRequestToJSON(value?: CreateSponsoredAdCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'goal': value.goal,
    'dailyBudgetCents': value.dailyBudgetCents,
    'totalBudgetCents': value.totalBudgetCents,
    'defaultBidCents': value.defaultBidCents,
    'bidStrategy': value.bidStrategy,
    'startsAt': value.startsAt === undefined ? undefined : (value.startsAt === null ? null : value.startsAt.toISOString()),
    'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
    'placements': value.placements === undefined ? undefined : ((value.placements as Array<any>).map(CreateSponsoredAdCampaignRequestPlacementsItemToJSON)),
    'targetCategories': value.targetCategories,
    'targetRegions': value.targetRegions,
    'targetDevices': value.targetDevices === undefined ? undefined : ((value.targetDevices as Array<any>).map(CreateSponsoredAdCampaignRequestTargetDevicesItemToJSON)),
    'listings': value.listings === undefined ? undefined : ((value.listings as Array<any>).map(CreateSponsoredAdCampaignRequestListingsToJSON)),
    'keywords': value.keywords === undefined ? undefined : ((value.keywords as Array<any>).map(CreateSponsoredAdCampaignRequestKeywordsToJSON)),
    'worldTargets': value.worldTargets === undefined ? undefined : ((value.worldTargets as Array<any>).map(CreateSponsoredAdCampaignRequestWorldTargetsToJSON)),
    'targetType': value.targetType,
    'targetCatalogId': value.targetCatalogId,
    'status': value.status,
  };
}

