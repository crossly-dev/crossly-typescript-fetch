export interface ListProfileStatsItemItems {
	label: string;
	share: number;
	value?: number | null;
}
export function ListProfileStatsItemItemsFromJSON(json: any): ListProfileStatsItemItems {
	return ListProfileStatsItemItemsFromJSONTyped(json, false);
}
export function ListProfileStatsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemItems {
	if (json == null) return json;
	return {
		'label': json['label'],
		'share': json['share'],
		'value': json['value'] ?? undefined,
	};
}
export function ListProfileStatsItemItemsToJSON(value?: ListProfileStatsItemItems | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'share': value.share,
		'value': value.value,
	};
}
