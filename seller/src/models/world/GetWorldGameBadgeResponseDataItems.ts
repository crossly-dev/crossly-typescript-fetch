export interface GetWorldGameBadgeResponseDataItems {
	id: string;
	name: string;
	description: string;
	iconUrl?: string | null;
	awardedCount: number;
	/** Share of the game's players who hold it (null before anyone played). */
	rarityPercent?: number | null;
	rarity: string;
	/** When the signed-in viewer earned it; null = not yet (or signed out). */
	earnedAt?: string | null;
	createdAt: string;
}
export function GetWorldGameBadgeResponseDataItemsFromJSON(json: any): GetWorldGameBadgeResponseDataItems {
	return GetWorldGameBadgeResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldGameBadgeResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameBadgeResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'awardedCount': json['awardedCount'],
		'rarityPercent': json['rarityPercent'] ?? undefined,
		'rarity': json['rarity'],
		'earnedAt': json['earnedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetWorldGameBadgeResponseDataItemsToJSON(value?: GetWorldGameBadgeResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'awardedCount': value.awardedCount,
		'rarityPercent': value.rarityPercent,
		'rarity': value.rarity,
		'earnedAt': value.earnedAt,
		'createdAt': value.createdAt,
	};
}
