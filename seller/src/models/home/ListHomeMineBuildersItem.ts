export interface ListHomeMineBuildersItem {
	userId: string;
	name: string;
	/** False once the friendship ended: listed so the owner sees it, but powerless. */
	friends: boolean;
}
export function ListHomeMineBuildersItemFromJSON(json: any): ListHomeMineBuildersItem {
	return ListHomeMineBuildersItemFromJSONTyped(json, false);
}
export function ListHomeMineBuildersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeMineBuildersItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'friends': json['friends'],
	};
}
export function ListHomeMineBuildersItemToJSON(value?: ListHomeMineBuildersItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'friends': value.friends,
	};
}
