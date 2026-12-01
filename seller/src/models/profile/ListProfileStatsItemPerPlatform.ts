export interface ListProfileStatsItemPerPlatform {
	platform: string;
	text: string;
	value?: number | null;
	share: number;
}
export function ListProfileStatsItemPerPlatformFromJSON(json: any): ListProfileStatsItemPerPlatform {
	return ListProfileStatsItemPerPlatformFromJSONTyped(json, false);
}
export function ListProfileStatsItemPerPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemPerPlatform {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'text': json['text'],
		'value': json['value'] ?? undefined,
		'share': json['share'],
	};
}
export function ListProfileStatsItemPerPlatformToJSON(value?: ListProfileStatsItemPerPlatform | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'text': value.text,
		'value': value.value,
		'share': value.share,
	};
}
