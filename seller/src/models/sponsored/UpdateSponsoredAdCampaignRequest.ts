import { exists } from '../../runtime.ts';
import { CreateSponsoredAdCampaignRequestKeywords, CreateSponsoredAdCampaignRequestKeywordsFromJSON, CreateSponsoredAdCampaignRequestKeywordsToJSON } from './CreateSponsoredAdCampaignRequestKeywords.ts';
import { CreateSponsoredAdCampaignRequestListings, CreateSponsoredAdCampaignRequestListingsFromJSON, CreateSponsoredAdCampaignRequestListingsToJSON } from './CreateSponsoredAdCampaignRequestListings.ts';
import { CreateSponsoredAdCampaignRequestWorldTargets, CreateSponsoredAdCampaignRequestWorldTargetsFromJSON, CreateSponsoredAdCampaignRequestWorldTargetsToJSON } from './CreateSponsoredAdCampaignRequestWorldTargets.ts';
import { UpdateSponsoredAdCampaignRequestPlacementsItem, UpdateSponsoredAdCampaignRequestPlacementsItemFromJSON, UpdateSponsoredAdCampaignRequestPlacementsItemToJSON } from './UpdateSponsoredAdCampaignRequestPlacementsItem.ts';
import { UpdateSponsoredAdCampaignRequestTargetDevicesItem, UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSON, UpdateSponsoredAdCampaignRequestTargetDevicesItemToJSON } from './UpdateSponsoredAdCampaignRequestTargetDevicesItem.ts';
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
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'goal': json['goal'] ?? undefined,
		'dailyBudgetCents': json['dailyBudgetCents'] ?? undefined,
		'totalBudgetCents': json['totalBudgetCents'] ?? undefined,
		'defaultBidCents': json['defaultBidCents'] ?? undefined,
		'bidStrategy': json['bidStrategy'] ?? undefined,
		'startsAt': !exists(json, 'startsAt') ? undefined : (json['startsAt'] === null ? null : new Date(json['startsAt'])),
		'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
		'placements': !exists(json, 'placements') ? undefined : ((json['placements'] as Array<any>).map(UpdateSponsoredAdCampaignRequestPlacementsItemFromJSON)),
		'targetCategories': json['targetCategories'] ?? undefined,
		'targetRegions': json['targetRegions'] ?? undefined,
		'targetDevices': !exists(json, 'targetDevices') ? undefined : ((json['targetDevices'] as Array<any>).map(UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSON)),
		'listings': !exists(json, 'listings') ? undefined : ((json['listings'] as Array<any>).map(CreateSponsoredAdCampaignRequestListingsFromJSON)),
		'keywords': !exists(json, 'keywords') ? undefined : ((json['keywords'] as Array<any>).map(CreateSponsoredAdCampaignRequestKeywordsFromJSON)),
		'worldTargets': !exists(json, 'worldTargets') ? undefined : ((json['worldTargets'] as Array<any>).map(CreateSponsoredAdCampaignRequestWorldTargetsFromJSON)),
	};
}
export function UpdateSponsoredAdCampaignRequestToJSON(value?: UpdateSponsoredAdCampaignRequest | null): any {
	if (value == null) return value;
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
