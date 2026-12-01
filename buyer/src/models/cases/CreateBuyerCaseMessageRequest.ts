export interface CreateBuyerCaseMessageRequest {
	/** The message. */
	body: string;
	/** Optional image URLs. */
	attachmentUrls?: Array<string>;
}
export function CreateBuyerCaseMessageRequestFromJSON(json: any): CreateBuyerCaseMessageRequest {
	return CreateBuyerCaseMessageRequestFromJSONTyped(json, false);
}
export function CreateBuyerCaseMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCaseMessageRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
		'attachmentUrls': json['attachmentUrls'] ?? undefined,
	};
}
export function CreateBuyerCaseMessageRequestToJSON(value?: CreateBuyerCaseMessageRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'attachmentUrls': value.attachmentUrls,
	};
}
