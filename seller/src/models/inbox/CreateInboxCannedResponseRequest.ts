export interface CreateInboxCannedResponseRequest {
	name: string;
	body: string;
}
export function CreateInboxCannedResponseRequestFromJSON(json: any): CreateInboxCannedResponseRequest {
	return CreateInboxCannedResponseRequestFromJSONTyped(json, false);
}
export function CreateInboxCannedResponseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxCannedResponseRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'body': json['body'],
	};
}
export function CreateInboxCannedResponseRequestToJSON(value?: CreateInboxCannedResponseRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'body': value.body,
	};
}
