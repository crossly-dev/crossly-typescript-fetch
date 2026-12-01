export interface GetVaultMarketUnitStoryResponseHolder {
	label: string;
	handle?: string | null;
	profileUrl?: string | null;
	you: boolean;
}
export function GetVaultMarketUnitStoryResponseHolderFromJSON(json: any): GetVaultMarketUnitStoryResponseHolder {
	return GetVaultMarketUnitStoryResponseHolderFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseHolder {
	if (json == null) return json;
	return {
		'label': json['label'],
		'handle': json['handle'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
		'you': json['you'],
	};
}
export function GetVaultMarketUnitStoryResponseHolderToJSON(value?: GetVaultMarketUnitStoryResponseHolder | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'handle': value.handle,
		'profileUrl': value.profileUrl,
		'you': value.you,
	};
}
