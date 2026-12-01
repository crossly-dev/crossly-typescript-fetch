export interface AutomationResponseDataLimits {
	platform: string;
	action: AutomationResponseDataLimitsActionEnum;
	cap: number;
	recommended?: number | null;
	custom: boolean;
}
export enum AutomationResponseDataLimitsActionEnum {
	Offers = 'offers',
	Shares = 'shares',
	Follows = 'follows',
	Relists = 'relists',
	PriceChanges = 'price_changes'
}
export function AutomationResponseDataLimitsFromJSON(json: any): AutomationResponseDataLimits {
	return AutomationResponseDataLimitsFromJSONTyped(json, false);
}
export function AutomationResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponseDataLimits {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'action': json['action'],
		'cap': json['cap'],
		'recommended': json['recommended'] ?? undefined,
		'custom': json['custom'],
	};
}
export function AutomationResponseDataLimitsToJSON(value?: AutomationResponseDataLimits | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'action': value.action,
		'cap': value.cap,
		'recommended': value.recommended,
		'custom': value.custom,
	};
}
