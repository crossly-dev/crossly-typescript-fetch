export interface GetTcgCreatorGameResponseDataCards {
	art?: string | null;
	/** `<set>-<slug>`, lowercase. Stable forever (it names the NFT). */
	id: string;
	/** Set code, e.g. `GH1`. */
	set: string;
	/** Collector number within the set. */
	no: number;
	name: string;
	/** Game-defined type (hunter, move, ...). */
	type: string;
	rarity: GetTcgCreatorGameResponseDataCardsRarityEnum;
	/** Faction / colour / house, when the game has them. */
	faction?: string | null;
	/** Rules text, one line per paragraph -- what the card frame prints. */
	text: Array<string>;
	/** Flavour line, optional. */
	flavor?: string | null;
	data?: { [key: string]: any; } | null;
}
export enum GetTcgCreatorGameResponseDataCardsRarityEnum {
	Common = 'common',
	Uncommon = 'uncommon',
	Rare = 'rare',
	Legendary = 'legendary'
}
export function GetTcgCreatorGameResponseDataCardsFromJSON(json: any): GetTcgCreatorGameResponseDataCards {
	return GetTcgCreatorGameResponseDataCardsFromJSONTyped(json, false);
}
export function GetTcgCreatorGameResponseDataCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponseDataCards {
	if (json == null) return json;
	return {
		'art': json['art'] ?? undefined,
		'id': json['id'],
		'set': json['set'],
		'no': json['no'],
		'name': json['name'],
		'type': json['type'],
		'rarity': json['rarity'],
		'faction': json['faction'] ?? undefined,
		'text': json['text'],
		'flavor': json['flavor'] ?? undefined,
		'data': json['data'] ?? undefined,
	};
}
export function GetTcgCreatorGameResponseDataCardsToJSON(value?: GetTcgCreatorGameResponseDataCards | null): any {
	if (value == null) return value;
	return {
		'art': value.art,
		'id': value.id,
		'set': value.set,
		'no': value.no,
		'name': value.name,
		'type': value.type,
		'rarity': value.rarity,
		'faction': value.faction,
		'text': value.text,
		'flavor': value.flavor,
		'data': value.data,
	};
}
