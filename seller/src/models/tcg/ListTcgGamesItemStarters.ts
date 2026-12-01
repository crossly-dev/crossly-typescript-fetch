export interface ListTcgGamesItemStarters {
	key: string;
	name: string;
}
export function ListTcgGamesItemStartersFromJSON(json: any): ListTcgGamesItemStarters {
	return ListTcgGamesItemStartersFromJSONTyped(json, false);
}
export function ListTcgGamesItemStartersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgGamesItemStarters {
	if (json == null) return json;
	return {
		'key': json['key'],
		'name': json['name'],
	};
}
export function ListTcgGamesItemStartersToJSON(value?: ListTcgGamesItemStarters | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'name': value.name,
	};
}
