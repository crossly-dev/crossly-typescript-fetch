export interface CreateBuyerLockonConfirmResponseHudFacts {
	label: string;
	value: string;
	/** `good` is a saving or a strong signal; `warn` is a reason to hesitate. */
	tone?: CreateBuyerLockonConfirmResponseHudFactsToneEnum;
}
export enum CreateBuyerLockonConfirmResponseHudFactsToneEnum {
	Neutral = 'neutral',
	Warn = 'warn',
	Good = 'good'
}
export function CreateBuyerLockonConfirmResponseHudFactsFromJSON(json: any): CreateBuyerLockonConfirmResponseHudFacts {
	return CreateBuyerLockonConfirmResponseHudFactsFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseHudFactsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseHudFacts {
	if (json == null) return json;
	return {
		'label': json['label'],
		'value': json['value'],
		'tone': json['tone'] ?? undefined,
	};
}
export function CreateBuyerLockonConfirmResponseHudFactsToJSON(value?: CreateBuyerLockonConfirmResponseHudFacts | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'value': value.value,
		'tone': value.tone,
	};
}
