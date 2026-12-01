import { exists } from '../../runtime.ts';
import { CreateCbxCampaignRequestEligibilityMinMetric, CreateCbxCampaignRequestEligibilityMinMetricFromJSON, CreateCbxCampaignRequestEligibilityMinMetricToJSON } from './CreateCbxCampaignRequestEligibilityMinMetric.ts';
export interface CreateCbxCampaignRequestEligibility {
	minMetric?: CreateCbxCampaignRequestEligibilityMinMetric;
}
export function CreateCbxCampaignRequestEligibilityFromJSON(json: any): CreateCbxCampaignRequestEligibility {
	return CreateCbxCampaignRequestEligibilityFromJSONTyped(json, false);
}
export function CreateCbxCampaignRequestEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignRequestEligibility {
	if (json == null) return json;
	return {
		'minMetric': !exists(json, 'minMetric') ? undefined : CreateCbxCampaignRequestEligibilityMinMetricFromJSON(json['minMetric']),
	};
}
export function CreateCbxCampaignRequestEligibilityToJSON(value?: CreateCbxCampaignRequestEligibility | null): any {
	if (value == null) return value;
	return {
		'minMetric': CreateCbxCampaignRequestEligibilityMinMetricToJSON(value.minMetric),
	};
}
