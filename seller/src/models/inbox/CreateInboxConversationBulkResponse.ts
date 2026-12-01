export interface CreateInboxConversationBulkResponse {
	affected: number;
}
export function CreateInboxConversationBulkResponseFromJSON(json: any): CreateInboxConversationBulkResponse {
	return CreateInboxConversationBulkResponseFromJSONTyped(json, false);
}
export function CreateInboxConversationBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkResponse {
	if (json == null) return json;
	return {
		'affected': json['affected'],
	};
}
export function CreateInboxConversationBulkResponseToJSON(value?: CreateInboxConversationBulkResponse | null): any {
	if (value == null) return value;
	return {
		'affected': value.affected,
	};
}
