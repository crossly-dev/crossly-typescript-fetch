export interface ListHomeOfTheWeekItem {
	slug: string;
	ownerName: string;
	visitors: number;
	here: number;
}
export function ListHomeOfTheWeekItemFromJSON(json: any): ListHomeOfTheWeekItem {
	return ListHomeOfTheWeekItemFromJSONTyped(json, false);
}
export function ListHomeOfTheWeekItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeOfTheWeekItem {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'ownerName': json['ownerName'],
		'visitors': json['visitors'],
		'here': json['here'],
	};
}
export function ListHomeOfTheWeekItemToJSON(value?: ListHomeOfTheWeekItem | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'ownerName': value.ownerName,
		'visitors': value.visitors,
		'here': value.here,
	};
}
