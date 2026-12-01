export interface GetWorldParentalMeResponseDataControls {
	maxRating: GetWorldParentalMeResponseDataControlsMaxRatingEnum;
	chat: GetWorldParentalMeResponseDataControlsChatEnum;
	/** Crossly Carnival purchases per calendar month (UTC), cents. null = no limit, 0 = purchases off. */
	monthlySpendLimitCents?: number | null;
}
export enum GetWorldParentalMeResponseDataControlsMaxRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen'
}/**
*/
export enum GetWorldParentalMeResponseDataControlsChatEnum {
	Off = 'off',
	Friends = 'friends',
	On = 'on'
}
export function GetWorldParentalMeResponseDataControlsFromJSON(json: any): GetWorldParentalMeResponseDataControls {
	return GetWorldParentalMeResponseDataControlsFromJSONTyped(json, false);
}
export function GetWorldParentalMeResponseDataControlsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldParentalMeResponseDataControls {
	if (json == null) return json;
	return {
		'maxRating': json['maxRating'],
		'chat': json['chat'],
		'monthlySpendLimitCents': json['monthlySpendLimitCents'] ?? undefined,
	};
}
export function GetWorldParentalMeResponseDataControlsToJSON(value?: GetWorldParentalMeResponseDataControls | null): any {
	if (value == null) return value;
	return {
		'maxRating': value.maxRating,
		'chat': value.chat,
		'monthlySpendLimitCents': value.monthlySpendLimitCents,
	};
}
