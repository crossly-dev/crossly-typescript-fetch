export interface ListMagicRecentItem {
	id: string;
	imageUrl: string;
	createdAt: Date;
	topMatchTitle: string;
	matchCount: number;
}
export function ListMagicRecentItemFromJSON(json: any): ListMagicRecentItem {
	return ListMagicRecentItemFromJSONTyped(json, false);
}
export function ListMagicRecentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMagicRecentItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'imageUrl': json['imageUrl'],
		'createdAt': (new Date(json['createdAt'])),
		'topMatchTitle': json['topMatchTitle'],
		'matchCount': json['matchCount'],
	};
}
export function ListMagicRecentItemToJSON(value?: ListMagicRecentItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'imageUrl': value.imageUrl,
		'createdAt': (value.createdAt.toISOString()),
		'topMatchTitle': value.topMatchTitle,
		'matchCount': value.matchCount,
	};
}
