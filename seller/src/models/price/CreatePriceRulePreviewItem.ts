import { CreatePriceRulePreviewItemStepsItem, CreatePriceRulePreviewItemStepsItemFromJSON, CreatePriceRulePreviewItemStepsItemToJSON } from './CreatePriceRulePreviewItemStepsItem.ts';
export interface CreatePriceRulePreviewItem {
	platform: string;
	/**
	 * 'override' = the listing's own price for this platform; 'ruled' = a rule
	 * priced it; 'unruled' = the master price as-is; 'refused' = the rule cannot
	 * price it (no FX rate / ≤ 0) and a publish would be refused.
	 */
	source: CreatePriceRulePreviewItemSourceEnum;
	price?: number | null;
	currency?: string | null;
	ruleId?: string | null;
	steps: Array<CreatePriceRulePreviewItemStepsItem>;
	message?: string | null;
	/** The platform's fee on `price` and the payout after it, in `currency`; null without a price. */
	fee?: number | null;
	net?: number | null;
}
export enum CreatePriceRulePreviewItemSourceEnum {
	Override = 'override',
	Refused = 'refused',
	Ruled = 'ruled',
	Unruled = 'unruled'
}
export function CreatePriceRulePreviewItemFromJSON(json: any): CreatePriceRulePreviewItem {
	return CreatePriceRulePreviewItemFromJSONTyped(json, false);
}
export function CreatePriceRulePreviewItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePriceRulePreviewItem {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'source': json['source'],
		'price': json['price'] ?? undefined,
		'currency': json['currency'] ?? undefined,
		'ruleId': json['ruleId'] ?? undefined,
		'steps': ((json['steps'] as Array<any>).map(CreatePriceRulePreviewItemStepsItemFromJSON)),
		'message': json['message'] ?? undefined,
		'fee': json['fee'] ?? undefined,
		'net': json['net'] ?? undefined,
	};
}
export function CreatePriceRulePreviewItemToJSON(value?: CreatePriceRulePreviewItem | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'source': value.source,
		'price': value.price,
		'currency': value.currency,
		'ruleId': value.ruleId,
		'steps': ((value.steps as Array<any>).map(CreatePriceRulePreviewItemStepsItemToJSON)),
		'message': value.message,
		'fee': value.fee,
		'net': value.net,
	};
}
