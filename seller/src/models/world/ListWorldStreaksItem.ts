export interface ListWorldStreaksItem {
	name: string;
	days: number;
}
export function ListWorldStreaksItemFromJSON(json: any): ListWorldStreaksItem {
	return ListWorldStreaksItemFromJSONTyped(json, false);
}
export function ListWorldStreaksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStreaksItem {
	if (json == null) return json;
	return {
		'name': json['name'],
		'days': json['days'],
	};
}
export function ListWorldStreaksItemToJSON(value?: ListWorldStreaksItem | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'days': value.days,
	};
}
