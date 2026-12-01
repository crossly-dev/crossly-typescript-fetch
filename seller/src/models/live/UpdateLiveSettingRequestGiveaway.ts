export interface UpdateLiveSettingRequestGiveaway {
	entryMethod?: UpdateLiveSettingRequestGiveawayEntryMethodEnum;
	entryKeyword?: string | null;
	winnersCount?: number;
}
export enum UpdateLiveSettingRequestGiveawayEntryMethodEnum {
	Follow = 'follow',
	Comment = 'comment',
	Tip = 'tip'
}
export function UpdateLiveSettingRequestGiveawayFromJSON(json: any): UpdateLiveSettingRequestGiveaway {
	return UpdateLiveSettingRequestGiveawayFromJSONTyped(json, false);
}
export function UpdateLiveSettingRequestGiveawayFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveSettingRequestGiveaway {
	if (json == null) return json;
	return {
		'entryMethod': json['entryMethod'] ?? undefined,
		'entryKeyword': json['entryKeyword'] ?? undefined,
		'winnersCount': json['winnersCount'] ?? undefined,
	};
}
export function UpdateLiveSettingRequestGiveawayToJSON(value?: UpdateLiveSettingRequestGiveaway | null): any {
	if (value == null) return value;
	return {
		'entryMethod': value.entryMethod,
		'entryKeyword': value.entryKeyword,
		'winnersCount': value.winnersCount,
	};
}
