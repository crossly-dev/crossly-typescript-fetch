export interface CreatePriceRulePreviewItemStepsItem {
	kind: string;
	primaryPlatform?: string;
	primaryNet?: number;
	value: number;
	from?: string;
	to?: string;
	rate?: number;
	bufferPercent?: number;
	percent?: number;
	amount?: number;
	mode?: CreatePriceRulePreviewItemStepsItemModeEnum;
	floor?: number;
	ceiling?: number;
}
export enum CreatePriceRulePreviewItemStepsItemModeEnum {
	None = 'none',
	_99 = '99',
	_95 = '95',
	Whole = 'whole'
}
export function CreatePriceRulePreviewItemStepsItemFromJSON(json: any): CreatePriceRulePreviewItemStepsItem {
	return CreatePriceRulePreviewItemStepsItemFromJSONTyped(json, false);
}
export function CreatePriceRulePreviewItemStepsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePriceRulePreviewItemStepsItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'primaryPlatform': json['primaryPlatform'] ?? undefined,
		'primaryNet': json['primaryNet'] ?? undefined,
		'value': json['value'],
		'from': json['from'] ?? undefined,
		'to': json['to'] ?? undefined,
		'rate': json['rate'] ?? undefined,
		'bufferPercent': json['bufferPercent'] ?? undefined,
		'percent': json['percent'] ?? undefined,
		'amount': json['amount'] ?? undefined,
		'mode': json['mode'] ?? undefined,
		'floor': json['floor'] ?? undefined,
		'ceiling': json['ceiling'] ?? undefined,
	};
}
export function CreatePriceRulePreviewItemStepsItemToJSON(value?: CreatePriceRulePreviewItemStepsItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'primaryPlatform': value.primaryPlatform,
		'primaryNet': value.primaryNet,
		'value': value.value,
		'from': value.from,
		'to': value.to,
		'rate': value.rate,
		'bufferPercent': value.bufferPercent,
		'percent': value.percent,
		'amount': value.amount,
		'mode': value.mode,
		'floor': value.floor,
		'ceiling': value.ceiling,
	};
}
