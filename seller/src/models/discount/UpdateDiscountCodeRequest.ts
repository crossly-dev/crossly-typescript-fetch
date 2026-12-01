import { exists } from '../../runtime.ts';
import { CreateDiscountCodeRequestRules, CreateDiscountCodeRequestRulesFromJSON, CreateDiscountCodeRequestRulesToJSON } from './CreateDiscountCodeRequestRules.ts';
export interface UpdateDiscountCodeRequest {
	code?: string;
	name?: string | null;
	kind?: UpdateDiscountCodeRequestKindEnum;
	rules?: CreateDiscountCodeRequestRules;
}
export enum UpdateDiscountCodeRequestKindEnum {
	Fixed = 'fixed',
	Percent = 'percent',
	FreeShipping = 'free_shipping',
	Bxgy = 'bxgy',
	SpendTiers = 'spend_tiers',
	FixedPriceSet = 'fixed_price_set'
}
export function UpdateDiscountCodeRequestFromJSON(json: any): UpdateDiscountCodeRequest {
	return UpdateDiscountCodeRequestFromJSONTyped(json, false);
}
export function UpdateDiscountCodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscountCodeRequest {
	if (json == null) return json;
	return {
		'code': json['code'] ?? undefined,
		'name': json['name'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'rules': !exists(json, 'rules') ? undefined : CreateDiscountCodeRequestRulesFromJSON(json['rules']),
	};
}
export function UpdateDiscountCodeRequestToJSON(value?: UpdateDiscountCodeRequest | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'name': value.name,
		'kind': value.kind,
		'rules': CreateDiscountCodeRequestRulesToJSON(value.rules),
	};
}
