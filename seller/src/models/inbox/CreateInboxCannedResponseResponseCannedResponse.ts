export interface CreateInboxCannedResponseResponseCannedResponse {
	id: string;
	name: string;
	createdAt: Date;
	userId: string;
	sortOrder: number;
	title?: string | null;
	body: string;
	surface: string;
}
export function CreateInboxCannedResponseResponseCannedResponseFromJSON(json: any): CreateInboxCannedResponseResponseCannedResponse {
	return CreateInboxCannedResponseResponseCannedResponseFromJSONTyped(json, false);
}
export function CreateInboxCannedResponseResponseCannedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxCannedResponseResponseCannedResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'sortOrder': json['sortOrder'],
		'title': json['title'] ?? undefined,
		'body': json['body'],
		'surface': json['surface'],
	};
}
export function CreateInboxCannedResponseResponseCannedResponseToJSON(value?: CreateInboxCannedResponseResponseCannedResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'sortOrder': value.sortOrder,
		'title': value.title,
		'body': value.body,
		'surface': value.surface,
	};
}
