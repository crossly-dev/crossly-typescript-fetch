import { exists } from '../../runtime.ts';
import { CreateOfferRuleRequestConfig, CreateOfferRuleRequestConfigFromJSON, CreateOfferRuleRequestConfigToJSON } from './CreateOfferRuleRequestConfig.ts';
export interface UpdateOfferRuleRequest {
	name?: string;
	config?: CreateOfferRuleRequestConfig;
	active?: boolean;
}
export function UpdateOfferRuleRequestFromJSON(json: any): UpdateOfferRuleRequest {
	return UpdateOfferRuleRequestFromJSONTyped(json, false);
}
export function UpdateOfferRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOfferRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'config': !exists(json, 'config') ? undefined : CreateOfferRuleRequestConfigFromJSON(json['config']),
		'active': json['active'] ?? undefined,
	};
}
export function UpdateOfferRuleRequestToJSON(value?: UpdateOfferRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'config': CreateOfferRuleRequestConfigToJSON(value.config),
		'active': value.active,
	};
}
