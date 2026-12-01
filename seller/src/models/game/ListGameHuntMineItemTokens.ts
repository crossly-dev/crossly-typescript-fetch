export interface ListGameHuntMineItemTokens {
	id: string;
	x: number;
	z: number;
}
export function ListGameHuntMineItemTokensFromJSON(json: any): ListGameHuntMineItemTokens {
	return ListGameHuntMineItemTokensFromJSONTyped(json, false);
}
export function ListGameHuntMineItemTokensFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntMineItemTokens {
	if (json == null) return json;
	return {
		'id': json['id'],
		'x': json['x'],
		'z': json['z'],
	};
}
export function ListGameHuntMineItemTokensToJSON(value?: ListGameHuntMineItemTokens | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'x': value.x,
		'z': value.z,
	};
}
