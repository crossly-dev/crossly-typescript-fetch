export interface UpdateWorldParentalChildrenRequestSettings {
	maxRating?: UpdateWorldParentalChildrenRequestSettingsMaxRatingEnum;
	chat?: UpdateWorldParentalChildrenRequestSettingsChatEnum;
	monthlySpendLimitCents?: number | null;
}
export enum UpdateWorldParentalChildrenRequestSettingsMaxRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen'
}/**
*/
export enum UpdateWorldParentalChildrenRequestSettingsChatEnum {
	Off = 'off',
	Friends = 'friends',
	On = 'on'
}
export function UpdateWorldParentalChildrenRequestSettingsFromJSON(json: any): UpdateWorldParentalChildrenRequestSettings {
	return UpdateWorldParentalChildrenRequestSettingsFromJSONTyped(json, false);
}
export function UpdateWorldParentalChildrenRequestSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldParentalChildrenRequestSettings {
	if (json == null) return json;
	return {
		'maxRating': json['maxRating'] ?? undefined,
		'chat': json['chat'] ?? undefined,
		'monthlySpendLimitCents': json['monthlySpendLimitCents'] ?? undefined,
	};
}
export function UpdateWorldParentalChildrenRequestSettingsToJSON(value?: UpdateWorldParentalChildrenRequestSettings | null): any {
	if (value == null) return value;
	return {
		'maxRating': value.maxRating,
		'chat': value.chat,
		'monthlySpendLimitCents': value.monthlySpendLimitCents,
	};
}
