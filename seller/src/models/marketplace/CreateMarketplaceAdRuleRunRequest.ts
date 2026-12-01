export interface CreateMarketplaceAdRuleRunRequest {
	dryRun?: boolean;
}
export function CreateMarketplaceAdRuleRunRequestFromJSON(json: any): CreateMarketplaceAdRuleRunRequest {
	return CreateMarketplaceAdRuleRunRequestFromJSONTyped(json, false);
}
export function CreateMarketplaceAdRuleRunRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunRequest {
	if (json == null) return json;
	return {
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateMarketplaceAdRuleRunRequestToJSON(value?: CreateMarketplaceAdRuleRunRequest | null): any {
	if (value == null) return value;
	return {
		'dryRun': value.dryRun,
	};
}
