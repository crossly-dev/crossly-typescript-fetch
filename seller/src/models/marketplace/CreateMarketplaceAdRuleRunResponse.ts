import { CreateMarketplaceAdRuleRunResponseData, CreateMarketplaceAdRuleRunResponseDataFromJSON, CreateMarketplaceAdRuleRunResponseDataToJSON } from './CreateMarketplaceAdRuleRunResponseData.ts';
export interface CreateMarketplaceAdRuleRunResponse {
	data: CreateMarketplaceAdRuleRunResponseData;
}
export function CreateMarketplaceAdRuleRunResponseFromJSON(json: any): CreateMarketplaceAdRuleRunResponse {
	return CreateMarketplaceAdRuleRunResponseFromJSONTyped(json, false);
}
export function CreateMarketplaceAdRuleRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunResponse {
	if (json == null) return json;
	return {
		'data': CreateMarketplaceAdRuleRunResponseDataFromJSON(json['data']),
	};
}
export function CreateMarketplaceAdRuleRunResponseToJSON(value?: CreateMarketplaceAdRuleRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateMarketplaceAdRuleRunResponseDataToJSON(value.data),
	};
}
