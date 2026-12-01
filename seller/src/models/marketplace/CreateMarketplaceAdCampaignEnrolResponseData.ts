import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdCampaignEnrolResponseDataCounts,
  CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSONTyped,
  CreateMarketplaceAdCampaignEnrolResponseDataCountsToJSON,
} from './CreateMarketplaceAdCampaignEnrolResponseDataCounts.ts';
import {
  CreateMarketplaceAdCampaignEnrolResponseDataOutcomes,
  CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSONTyped,
  CreateMarketplaceAdCampaignEnrolResponseDataOutcomesToJSON,
} from './CreateMarketplaceAdCampaignEnrolResponseDataOutcomes.ts';
import {
  CreateMarketplaceAdCampaignEnrolResponseDataPlan,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSONTyped,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON,
} from './CreateMarketplaceAdCampaignEnrolResponseDataPlan.ts';

export interface CreateMarketplaceAdCampaignEnrolResponseData {
  dryRun: boolean;
  plan: Array<CreateMarketplaceAdCampaignEnrolResponseDataPlan>;
  counts: CreateMarketplaceAdCampaignEnrolResponseDataCounts;
  /**
   * Applied runs only: one outcome per create / edit / remove.
   */
  outcomes: Array<CreateMarketplaceAdCampaignEnrolResponseDataOutcomes>;
  failed: number;
}

export function CreateMarketplaceAdCampaignEnrolResponseDataFromJSON(json: any): CreateMarketplaceAdCampaignEnrolResponseData {
  return CreateMarketplaceAdCampaignEnrolResponseDataFromJSONTyped(json, false);
}

export function CreateMarketplaceAdCampaignEnrolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdCampaignEnrolResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dryRun': json['dryRun'],
    'plan': ((json['plan'] as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON)),
    'counts': CreateMarketplaceAdCampaignEnrolResponseDataCountsFromJSON(json['counts']),
    'outcomes': ((json['outcomes'] as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataOutcomesFromJSON)),
    'failed': json['failed'],
  };
}

export function CreateMarketplaceAdCampaignEnrolResponseDataToJSON(value?: CreateMarketplaceAdCampaignEnrolResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dryRun': value.dryRun,
    'plan': ((value.plan as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON)),
    'counts': CreateMarketplaceAdCampaignEnrolResponseDataCountsToJSON(value.counts),
    'outcomes': ((value.outcomes as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataOutcomesToJSON)),
    'failed': value.failed,
  };
}

