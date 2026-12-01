export interface GetBuyerCaseResponseDataMessages {
	id: string;
	/** buyer | seller | ops | system. */
	authorRole: string;
	body: string;
	/** message | offer | decision | state_change. */
	kind: string;
	createdAt: string;
	attachmentUrls?: Array<string> | null;
}
export function GetBuyerCaseResponseDataMessagesFromJSON(json: any): GetBuyerCaseResponseDataMessages {
	return GetBuyerCaseResponseDataMessagesFromJSONTyped(json, false);
}
export function GetBuyerCaseResponseDataMessagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataMessages {
	if (json == null) return json;
	return {
		'id': json['id'],
		'authorRole': json['authorRole'],
		'body': json['body'],
		'kind': json['kind'],
		'createdAt': json['createdAt'],
		'attachmentUrls': json['attachmentUrls'] ?? undefined,
	};
}
export function GetBuyerCaseResponseDataMessagesToJSON(value?: GetBuyerCaseResponseDataMessages | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'authorRole': value.authorRole,
		'body': value.body,
		'kind': value.kind,
		'createdAt': value.createdAt,
		'attachmentUrls': value.attachmentUrls,
	};
}
