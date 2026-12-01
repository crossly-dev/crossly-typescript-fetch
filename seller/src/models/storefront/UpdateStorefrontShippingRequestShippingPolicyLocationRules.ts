export interface UpdateStorefrontShippingRequestShippingPolicyLocationRules {
	version?: number;
	include?: Array<any>;
	exclude?: Array<any>;
	onUnsupported?: UpdateStorefrontShippingRequestShippingPolicyLocationRulesOnUnsupportedEnum;
	source?: UpdateStorefrontShippingRequestShippingPolicyLocationRulesSourceEnum;
}
export enum UpdateStorefrontShippingRequestShippingPolicyLocationRulesOnUnsupportedEnum {
	Block = 'block',
	Closest = 'closest'
}/**
*/
export enum UpdateStorefrontShippingRequestShippingPolicyLocationRulesSourceEnum {
	Legacy = 'legacy',
	Seller = 'seller'
}
export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyLocationRules {
	return UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyLocationRules {
	if (json == null) return json;
	return {
		'version': json['version'] ?? undefined,
		'include': json['include'] ?? undefined,
		'exclude': json['exclude'] ?? undefined,
		'onUnsupported': json['onUnsupported'] ?? undefined,
		'source': json['source'] ?? undefined,
	};
}
export function UpdateStorefrontShippingRequestShippingPolicyLocationRulesToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyLocationRules | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'include': value.include,
		'exclude': value.exclude,
		'onUnsupported': value.onUnsupported,
		'source': value.source,
	};
}
