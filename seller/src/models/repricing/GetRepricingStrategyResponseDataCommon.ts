export interface GetRepricingStrategyResponseDataCommon {
	key: string;
	label: string;
	type: GetRepricingStrategyResponseDataCommonTypeEnum;
	min?: number | null;
	max?: number | null;
	options?: Array<{ [key: string]: any; }> | null;
	description?: string | null;
}
export enum GetRepricingStrategyResponseDataCommonTypeEnum {
	Number = 'number',
	Select = 'select',
	Cents = 'cents',
	Integer = 'integer',
	Percent = 'percent'
}
export function GetRepricingStrategyResponseDataCommonFromJSON(json: any): GetRepricingStrategyResponseDataCommon {
	return GetRepricingStrategyResponseDataCommonFromJSONTyped(json, false);
}
export function GetRepricingStrategyResponseDataCommonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponseDataCommon {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'type': json['type'],
		'min': json['min'] ?? undefined,
		'max': json['max'] ?? undefined,
		'options': json['options'] ?? undefined,
		'description': json['description'] ?? undefined,
	};
}
export function GetRepricingStrategyResponseDataCommonToJSON(value?: GetRepricingStrategyResponseDataCommon | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'type': value.type,
		'min': value.min,
		'max': value.max,
		'options': value.options,
		'description': value.description,
	};
}
