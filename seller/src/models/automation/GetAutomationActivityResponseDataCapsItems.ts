export interface GetAutomationActivityResponseDataCapsItems {
	platform: string;
	action: GetAutomationActivityResponseDataCapsItemsActionEnum;
	used: number;
	cap?: number | null;
	recommended?: number | null;
	custom: boolean;
}
export enum GetAutomationActivityResponseDataCapsItemsActionEnum {
	Offers = 'offers',
	Shares = 'shares',
	Follows = 'follows',
	Relists = 'relists',
	PriceChanges = 'price_changes'
}
export function GetAutomationActivityResponseDataCapsItemsFromJSON(json: any): GetAutomationActivityResponseDataCapsItems {
	return GetAutomationActivityResponseDataCapsItemsFromJSONTyped(json, false);
}
export function GetAutomationActivityResponseDataCapsItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataCapsItems {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'action': json['action'],
		'used': json['used'],
		'cap': json['cap'] ?? undefined,
		'recommended': json['recommended'] ?? undefined,
		'custom': json['custom'],
	};
}
export function GetAutomationActivityResponseDataCapsItemsToJSON(value?: GetAutomationActivityResponseDataCapsItems | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'action': value.action,
		'used': value.used,
		'cap': value.cap,
		'recommended': value.recommended,
		'custom': value.custom,
	};
}
