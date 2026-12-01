export interface CreateGroupBuyMessageRequest {
	title: string;
	body: string;
}
export function CreateGroupBuyMessageRequestFromJSON(json: any): CreateGroupBuyMessageRequest {
	return CreateGroupBuyMessageRequestFromJSONTyped(json, false);
}
export function CreateGroupBuyMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyMessageRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'body': json['body'],
	};
}
export function CreateGroupBuyMessageRequestToJSON(value?: CreateGroupBuyMessageRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'body': value.body,
	};
}
