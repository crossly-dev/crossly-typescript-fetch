import { ListMarketplaceAdRulesItem, ListMarketplaceAdRulesItemFromJSON, ListMarketplaceAdRulesItemToJSON } from '../marketplace/ListMarketplaceAdRulesItem.ts';
export interface MarketplaceAdRuleResponse {
	data: ListMarketplaceAdRulesItem;
}
export function MarketplaceAdRuleResponseFromJSON(json: any): MarketplaceAdRuleResponse {
	return MarketplaceAdRuleResponseFromJSONTyped(json, false);
}
export function MarketplaceAdRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketplaceAdRuleResponse {
	if (json == null) return json;
	return {
		'data': ListMarketplaceAdRulesItemFromJSON(json['data']),
	};
}
export function MarketplaceAdRuleResponseToJSON(value?: MarketplaceAdRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListMarketplaceAdRulesItemToJSON(value.data),
	};
}
