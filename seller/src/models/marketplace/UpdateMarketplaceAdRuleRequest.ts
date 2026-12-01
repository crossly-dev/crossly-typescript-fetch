import { exists } from '../../runtime.ts';
import { CreateMarketplaceAdRuleRequestFilters, CreateMarketplaceAdRuleRequestFiltersFromJSON, CreateMarketplaceAdRuleRequestFiltersToJSON } from './CreateMarketplaceAdRuleRequestFilters.ts';
export interface UpdateMarketplaceAdRuleRequest {
	name?: string;
	campaignId?: string;
	filters?: CreateMarketplaceAdRuleRequestFilters;
	ratePct?: number | null;
	maxRateByMargin?: boolean;
	enabled?: boolean;
}
export function UpdateMarketplaceAdRuleRequestFromJSON(json: any): UpdateMarketplaceAdRuleRequest {
	return UpdateMarketplaceAdRuleRequestFromJSONTyped(json, false);
}
export function UpdateMarketplaceAdRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMarketplaceAdRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'campaignId': json['campaignId'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateMarketplaceAdRuleRequestFiltersFromJSON(json['filters']),
		'ratePct': json['ratePct'] ?? undefined,
		'maxRateByMargin': json['maxRateByMargin'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function UpdateMarketplaceAdRuleRequestToJSON(value?: UpdateMarketplaceAdRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'campaignId': value.campaignId,
		'filters': CreateMarketplaceAdRuleRequestFiltersToJSON(value.filters),
		'ratePct': value.ratePct,
		'maxRateByMargin': value.maxRateByMargin,
		'enabled': value.enabled,
	};
}
