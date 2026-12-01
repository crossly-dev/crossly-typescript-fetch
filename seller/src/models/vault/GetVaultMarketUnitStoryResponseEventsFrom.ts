export interface GetVaultMarketUnitStoryResponseEventsFrom {
	label: string;
	handle?: string | null;
	profileUrl?: string | null;
	you: boolean;
}
export function GetVaultMarketUnitStoryResponseEventsFromFromJSON(json: any): GetVaultMarketUnitStoryResponseEventsFrom {
	return GetVaultMarketUnitStoryResponseEventsFromFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseEventsFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEventsFrom {
	if (json == null) return json;
	return {
		'label': json['label'],
		'handle': json['handle'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
		'you': json['you'],
	};
}
export function GetVaultMarketUnitStoryResponseEventsFromToJSON(value?: GetVaultMarketUnitStoryResponseEventsFrom | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'handle': value.handle,
		'profileUrl': value.profileUrl,
		'you': value.you,
	};
}
