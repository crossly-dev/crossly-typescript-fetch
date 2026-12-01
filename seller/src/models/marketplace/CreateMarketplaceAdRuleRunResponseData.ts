import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdCampaignEnrolResponseDataPlan,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSONTyped,
  CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON,
} from './CreateMarketplaceAdCampaignEnrolResponseDataPlan.ts';
import {
  CreateMarketplaceAdRuleRunResponseDataSummary,
  CreateMarketplaceAdRuleRunResponseDataSummaryFromJSON,
  CreateMarketplaceAdRuleRunResponseDataSummaryFromJSONTyped,
  CreateMarketplaceAdRuleRunResponseDataSummaryToJSON,
} from './CreateMarketplaceAdRuleRunResponseDataSummary.ts';

export interface CreateMarketplaceAdRuleRunResponseData {
  dryRun: boolean;
  summary: CreateMarketplaceAdRuleRunResponseDataSummary;
  plan: Array<CreateMarketplaceAdCampaignEnrolResponseDataPlan>;
}

export function CreateMarketplaceAdRuleRunResponseDataFromJSON(json: any): CreateMarketplaceAdRuleRunResponseData {
  return CreateMarketplaceAdRuleRunResponseDataFromJSONTyped(json, false);
}

export function CreateMarketplaceAdRuleRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dryRun': json['dryRun'],
    'summary': CreateMarketplaceAdRuleRunResponseDataSummaryFromJSON(json['summary']),
    'plan': ((json['plan'] as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON)),
  };
}

export function CreateMarketplaceAdRuleRunResponseDataToJSON(value?: CreateMarketplaceAdRuleRunResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dryRun': value.dryRun,
    'summary': CreateMarketplaceAdRuleRunResponseDataSummaryToJSON(value.summary),
    'plan': ((value.plan as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON)),
  };
}

