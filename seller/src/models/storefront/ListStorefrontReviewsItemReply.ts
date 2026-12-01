export interface ListStorefrontReviewsItemReply {
	body: string;
	at: string;
	editedAt?: string | null;
}
export function ListStorefrontReviewsItemReplyFromJSON(json: any): ListStorefrontReviewsItemReply {
	return ListStorefrontReviewsItemReplyFromJSONTyped(json, false);
}
export function ListStorefrontReviewsItemReplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontReviewsItemReply {
	if (json == null) return json;
	return {
		'body': json['body'],
		'at': json['at'],
		'editedAt': json['editedAt'] ?? undefined,
	};
}
export function ListStorefrontReviewsItemReplyToJSON(value?: ListStorefrontReviewsItemReply | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'at': value.at,
		'editedAt': value.editedAt,
	};
}
