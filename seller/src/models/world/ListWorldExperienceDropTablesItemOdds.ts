export interface ListWorldExperienceDropTablesItemOdds {
	id: string;
	name: string;
	kind: string;
	rarity?: string | null;
	weight: number;
	probability: number;
	percent: string;
}
export function ListWorldExperienceDropTablesItemOddsFromJSON(json: any): ListWorldExperienceDropTablesItemOdds {
	return ListWorldExperienceDropTablesItemOddsFromJSONTyped(json, false);
}
export function ListWorldExperienceDropTablesItemOddsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDropTablesItemOdds {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'kind': json['kind'],
		'rarity': json['rarity'] ?? undefined,
		'weight': json['weight'],
		'probability': json['probability'],
		'percent': json['percent'],
	};
}
export function ListWorldExperienceDropTablesItemOddsToJSON(value?: ListWorldExperienceDropTablesItemOdds | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'kind': value.kind,
		'rarity': value.rarity,
		'weight': value.weight,
		'probability': value.probability,
		'percent': value.percent,
	};
}
