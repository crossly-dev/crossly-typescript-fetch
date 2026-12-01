export interface ListEventAttendeesItem {
	userId: string;
	status: string;
	createdAt: string;
	name: string;
	username?: string | null;
	avatarUrl?: string | null;
}
export function ListEventAttendeesItemFromJSON(json: any): ListEventAttendeesItem {
	return ListEventAttendeesItemFromJSONTyped(json, false);
}
export function ListEventAttendeesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEventAttendeesItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'status': json['status'],
		'createdAt': json['createdAt'],
		'name': json['name'],
		'username': json['username'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
	};
}
export function ListEventAttendeesItemToJSON(value?: ListEventAttendeesItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'status': value.status,
		'createdAt': value.createdAt,
		'name': value.name,
		'username': value.username,
		'avatarUrl': value.avatarUrl,
	};
}
