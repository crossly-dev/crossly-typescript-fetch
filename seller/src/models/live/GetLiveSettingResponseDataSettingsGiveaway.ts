export interface GetLiveSettingResponseDataSettingsGiveaway {
	entryMethod: GetLiveSettingResponseDataSettingsGiveawayEntryMethodEnum;
	/** Only for `comment`: the word viewers type to enter. */
	entryKeyword?: string | null;
	winnersCount: number;
}
export enum GetLiveSettingResponseDataSettingsGiveawayEntryMethodEnum {
	Follow = 'follow',
	Comment = 'comment',
	Tip = 'tip'
}
export function GetLiveSettingResponseDataSettingsGiveawayFromJSON(json: any): GetLiveSettingResponseDataSettingsGiveaway {
	return GetLiveSettingResponseDataSettingsGiveawayFromJSONTyped(json, false);
}
export function GetLiveSettingResponseDataSettingsGiveawayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponseDataSettingsGiveaway {
	if (json == null) return json;
	return {
		'entryMethod': json['entryMethod'],
		'entryKeyword': json['entryKeyword'] ?? undefined,
		'winnersCount': json['winnersCount'],
	};
}
export function GetLiveSettingResponseDataSettingsGiveawayToJSON(value?: GetLiveSettingResponseDataSettingsGiveaway | null): any {
	if (value == null) return value;
	return {
		'entryMethod': value.entryMethod,
		'entryKeyword': value.entryKeyword,
		'winnersCount': value.winnersCount,
	};
}
