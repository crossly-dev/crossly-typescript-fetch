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
  CreateSponsoredAdCampaignRequestWorldTargets,
  CreateSponsoredAdCampaignRequestWorldTargetsFromJSON,
  CreateSponsoredAdCampaignRequestWorldTargetsFromJSONTyped,
  CreateSponsoredAdCampaignRequestWorldTargetsToJSON,
} from './CreateSponsoredAdCampaignRequestWorldTargets.ts';
import {
  UpdateSponsoredAdCampaignRequestPlacementsItem,
  UpdateSponsoredAdCampaignRequestPlacementsItemFromJSON,
  UpdateSponsoredAdCampaignRequestPlacementsItemFromJSONTyped,
  UpdateSponsoredAdCampaignRequestPlacementsItemToJSON,
} from './UpdateSponsoredAdCampaignRequestPlacementsItem.ts';
import {
  UpdateSponsoredAdCampaignRequestTargetDevicesItem,
  UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSON,
  UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped,
  UpdateSponsoredAdCampaignRequestTargetDevicesItemToJSON,
} from './UpdateSponsoredAdCampaignRequestTargetDevicesItem.ts';

export interface UpdateSponsoredAdCampaignRequest {
  name?: string;
  goal?: UpdateSponsoredAdCampaignRequestGoalEnum;
  dailyBudgetCents?: number;
  totalBudgetCents?: number | null;
  defaultBidCents?: number;
  bidStrategy?: UpdateSponsoredAdCampaignRequestBidStrategyEnum;
  startsAt?: Date | null;
  endsAt?: Date | null;
  placements?: Array<UpdateSponsoredAdCampaignRequestPlacementsItem>;
  targetCategories?: Array<string>;
  targetRegions?: Array<string>;
  targetDevices?: Array<UpdateSponsoredAdCampaignRequestTargetDevicesItem>;
  listings?: Array<CreateSponsoredAdCampaignRequestListings>;
  keywords?: Array<CreateSponsoredAdCampaignRequestKeywords>;
  worldTargets?: Array<CreateSponsoredAdCampaignRequestWorldTargets>;
}

export enum UpdateSponsoredAdCampaignRequestGoalEnum {
  Sales = 'sales',
  Visits = 'visits'
}/**
*/
export enum UpdateSponsoredAdCampaignRequestBidStrategyEnum {
  Manual = 'manual',
  Auto = 'auto'
}

export function UpdateSponsoredAdCampaignRequestFromJSON(json: any): UpdateSponsoredAdCampaignRequest {
  return UpdateSponsoredAdCampaignRequestFromJSONTyped(json, false);
}

export function UpdateSponsoredAdCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'goal': !exists(json, 'goal') ? undefined : json['goal'],
    'dailyBudgetCents': !exists(json, 'dailyBudgetCents') ? undefined : json['dailyBudgetCents'],
    'totalBudgetCents': !exists(json, 'totalBudgetCents') ? undefined : json['totalBudgetCents'],
    'defaultBidCents': !exists(json, 'defaultBidCents') ? undefined : json['defaultBidCents'],
    'bidStrategy': !exists(json, 'bidStrategy') ? undefined : json['bidStrategy'],
    'startsAt': !exists(json, 'startsAt') ? undefined : (json['startsAt'] === null ? null : new Date(json['startsAt'])),
    'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
    'placements': !exists(json, 'placements') ? undefined : ((json['placements'] as Array<any>).map(UpdateSponsoredAdCampaignRequestPlacementsItemFromJSON)),
    'targetCategories': !exists(json, 'targetCategories') ? undefined : json['targetCategories'],
    'targetRegions': !exists(json, 'targetRegions') ? undefined : json['targetRegions'],
    'targetDevices': !exists(json, 'targetDevices') ? undefined : ((json['targetDevices'] as Array<any>).map(UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSON)),
    'listings': !exists(json, 'listings') ? undefined : ((json['listings'] as Array<any>).map(CreateSponsoredAdCampaignRequestListingsFromJSON)),
    'keywords': !exists(json, 'keywords') ? undefined : ((json['keywords'] as Array<any>).map(CreateSponsoredAdCampaignRequestKeywordsFromJSON)),
    'worldTargets': !exists(json, 'worldTargets') ? undefined : ((json['worldTargets'] as Array<any>).map(CreateSponsoredAdCampaignRequestWorldTargetsFromJSON)),
  };
}

export function UpdateSponsoredAdCampaignRequestToJSON(value?: UpdateSponsoredAdCampaignRequest | null): any {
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
    'placements': value.placements === undefined ? undefined : ((value.placements as Array<any>).map(UpdateSponsoredAdCampaignRequestPlacementsItemToJSON)),
    'targetCategories': value.targetCategories,
    'targetRegions': value.targetRegions,
    'targetDevices': value.targetDevices === undefined ? undefined : ((value.targetDevices as Array<any>).map(UpdateSponsoredAdCampaignRequestTargetDevicesItemToJSON)),
    'listings': value.listings === undefined ? undefined : ((value.listings as Array<any>).map(CreateSponsoredAdCampaignRequestListingsToJSON)),
    'keywords': value.keywords === undefined ? undefined : ((value.keywords as Array<any>).map(CreateSponsoredAdCampaignRequestKeywordsToJSON)),
    'worldTargets': value.worldTargets === undefined ? undefined : ((value.worldTargets as Array<any>).map(CreateSponsoredAdCampaignRequestWorldTargetsToJSON)),
  };
}

