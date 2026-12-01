/** best_sale, member_since, best_month. */
export interface ListProfileStatsItemDetail {
	title?: string | null;
	imageUrl?: string | null;
	platform?: string | null;
	date?: string | null;
}
export function ListProfileStatsItemDetailFromJSON(json: any): ListProfileStatsItemDetail {
	return ListProfileStatsItemDetailFromJSONTyped(json, false);
}
export function ListProfileStatsItemDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemDetail {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'date': json['date'] ?? undefined,
	};
}
export function ListProfileStatsItemDetailToJSON(value?: ListProfileStatsItemDetail | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'imageUrl': value.imageUrl,
		'platform': value.platform,
		'date': value.date,
	};
}
