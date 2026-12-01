export interface ListWorldExperienceReceiptsItemDrop {
	id: string;
	name: string;
	kind: string;
	rarity?: string | null;
}
export function ListWorldExperienceReceiptsItemDropFromJSON(json: any): ListWorldExperienceReceiptsItemDrop {
	return ListWorldExperienceReceiptsItemDropFromJSONTyped(json, false);
}
export function ListWorldExperienceReceiptsItemDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceReceiptsItemDrop {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'kind': json['kind'],
		'rarity': json['rarity'] ?? undefined,
	};
}
export function ListWorldExperienceReceiptsItemDropToJSON(value?: ListWorldExperienceReceiptsItemDrop | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'kind': value.kind,
		'rarity': value.rarity,
	};
}
