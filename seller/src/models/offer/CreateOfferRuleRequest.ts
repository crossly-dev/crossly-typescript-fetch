import { CreateOfferRuleRequestConfig, CreateOfferRuleRequestConfigFromJSON, CreateOfferRuleRequestConfigToJSON } from './CreateOfferRuleRequestConfig.ts';
export interface CreateOfferRuleRequest {
	platform: string;
	config: CreateOfferRuleRequestConfig;
	name?: string;
	active?: boolean;
}
export function CreateOfferRuleRequestFromJSON(json: any): CreateOfferRuleRequest {
	return CreateOfferRuleRequestFromJSONTyped(json, false);
}
export function CreateOfferRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'config': CreateOfferRuleRequestConfigFromJSON(json['config']),
		'name': json['name'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function CreateOfferRuleRequestToJSON(value?: CreateOfferRuleRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'config': CreateOfferRuleRequestConfigToJSON(value.config),
		'name': value.name,
		'active': value.active,
	};
}
