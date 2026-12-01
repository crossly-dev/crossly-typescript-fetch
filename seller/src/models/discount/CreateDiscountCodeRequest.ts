import { exists } from '../../runtime.ts';
import { CreateDiscountCodeRequestRules, CreateDiscountCodeRequestRulesFromJSON, CreateDiscountCodeRequestRulesToJSON } from './CreateDiscountCodeRequestRules.ts';
export interface CreateDiscountCodeRequest {
	code: string;
	kind: CreateDiscountCodeRequestKindEnum;
	name?: string | null;
	rules?: CreateDiscountCodeRequestRules;
}
export enum CreateDiscountCodeRequestKindEnum {
	Fixed = 'fixed',
	Percent = 'percent',
	FreeShipping = 'free_shipping',
	Bxgy = 'bxgy',
	SpendTiers = 'spend_tiers',
	FixedPriceSet = 'fixed_price_set'
}
export function CreateDiscountCodeRequestFromJSON(json: any): CreateDiscountCodeRequest {
	return CreateDiscountCodeRequestFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequest {
	if (json == null) return json;
	return {
		'code': json['code'],
		'kind': json['kind'],
		'name': json['name'] ?? undefined,
		'rules': !exists(json, 'rules') ? undefined : CreateDiscountCodeRequestRulesFromJSON(json['rules']),
	};
}
export function CreateDiscountCodeRequestToJSON(value?: CreateDiscountCodeRequest | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'kind': value.kind,
		'name': value.name,
		'rules': CreateDiscountCodeRequestRulesToJSON(value.rules),
	};
}
