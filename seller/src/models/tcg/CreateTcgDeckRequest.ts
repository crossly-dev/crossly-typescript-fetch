export interface CreateTcgDeckRequest {
	name: string;
	boss: string;
	cards: Array<string>;
	id?: string;
}
export function CreateTcgDeckRequestFromJSON(json: any): CreateTcgDeckRequest {
	return CreateTcgDeckRequestFromJSONTyped(json, false);
}
export function CreateTcgDeckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgDeckRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'boss': json['boss'],
		'cards': json['cards'],
		'id': json['id'] ?? undefined,
	};
}
export function CreateTcgDeckRequestToJSON(value?: CreateTcgDeckRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'boss': value.boss,
		'cards': value.cards,
		'id': value.id,
	};
}
