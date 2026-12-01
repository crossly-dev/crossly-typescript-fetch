export interface ListWorldSpaceRequestsItem {
	userId: string;
	name?: string | null;
	at: Date;
}
export function ListWorldSpaceRequestsItemFromJSON(json: any): ListWorldSpaceRequestsItem {
	return ListWorldSpaceRequestsItemFromJSONTyped(json, false);
}
export function ListWorldSpaceRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpaceRequestsItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'] ?? undefined,
		'at': (new Date(json['at'])),
	};
}
export function ListWorldSpaceRequestsItemToJSON(value?: ListWorldSpaceRequestsItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'at': (value.at.toISOString()),
	};
}
