import { CreateMarketplaceAdCampaignEnrolResponseDataPlan, CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON, CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON } from './CreateMarketplaceAdCampaignEnrolResponseDataPlan.ts';
import { CreateMarketplaceAdRuleRunResponseDataSummary, CreateMarketplaceAdRuleRunResponseDataSummaryFromJSON, CreateMarketplaceAdRuleRunResponseDataSummaryToJSON } from './CreateMarketplaceAdRuleRunResponseDataSummary.ts';
export interface CreateMarketplaceAdRuleRunResponseData {
	dryRun: boolean;
	summary: CreateMarketplaceAdRuleRunResponseDataSummary;
	plan: Array<CreateMarketplaceAdCampaignEnrolResponseDataPlan>;
}
export function CreateMarketplaceAdRuleRunResponseDataFromJSON(json: any): CreateMarketplaceAdRuleRunResponseData {
	return CreateMarketplaceAdRuleRunResponseDataFromJSONTyped(json, false);
}
export function CreateMarketplaceAdRuleRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunResponseData {
	if (json == null) return json;
	return {
		'dryRun': json['dryRun'],
		'summary': CreateMarketplaceAdRuleRunResponseDataSummaryFromJSON(json['summary']),
		'plan': ((json['plan'] as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanFromJSON)),
	};
}
export function CreateMarketplaceAdRuleRunResponseDataToJSON(value?: CreateMarketplaceAdRuleRunResponseData | null): any {
	if (value == null) return value;
	return {
		'dryRun': value.dryRun,
		'summary': CreateMarketplaceAdRuleRunResponseDataSummaryToJSON(value.summary),
		'plan': ((value.plan as Array<any>).map(CreateMarketplaceAdCampaignEnrolResponseDataPlanToJSON)),
	};
}
