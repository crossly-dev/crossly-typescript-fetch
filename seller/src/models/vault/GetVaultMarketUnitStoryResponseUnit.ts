export interface GetVaultMarketUnitStoryResponseUnit {
	id: string;
	title?: string | null;
	imageUrl?: string | null;
	bookKey?: string | null;
	gradeLabel?: string | null;
	status: string;
	statusLabel: string;
	shelf?: string | null;
	since: string;
	certNo?: string | null;
}
export function GetVaultMarketUnitStoryResponseUnitFromJSON(json: any): GetVaultMarketUnitStoryResponseUnit {
	return GetVaultMarketUnitStoryResponseUnitFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseUnit {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'gradeLabel': json['gradeLabel'] ?? undefined,
		'status': json['status'],
		'statusLabel': json['statusLabel'],
		'shelf': json['shelf'] ?? undefined,
		'since': json['since'],
		'certNo': json['certNo'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseUnitToJSON(value?: GetVaultMarketUnitStoryResponseUnit | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'gradeLabel': value.gradeLabel,
		'status': value.status,
		'statusLabel': value.statusLabel,
		'shelf': value.shelf,
		'since': value.since,
		'certNo': value.certNo,
	};
}
