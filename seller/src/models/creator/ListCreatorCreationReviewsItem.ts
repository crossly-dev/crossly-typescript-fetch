export interface ListCreatorCreationReviewsItem {
	id: string;
	rating: number;
	body?: string | null;
	buyerName?: string | null;
	creatorReply?: string | null;
	creatorRepliedAt?: string | null;
	hidden: boolean;
	reported: boolean;
	createdAt: string;
}
export function ListCreatorCreationReviewsItemFromJSON(json: any): ListCreatorCreationReviewsItem {
	return ListCreatorCreationReviewsItemFromJSONTyped(json, false);
}
export function ListCreatorCreationReviewsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationReviewsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rating': json['rating'],
		'body': json['body'] ?? undefined,
		'buyerName': json['buyerName'] ?? undefined,
		'creatorReply': json['creatorReply'] ?? undefined,
		'creatorRepliedAt': json['creatorRepliedAt'] ?? undefined,
		'hidden': json['hidden'],
		'reported': json['reported'],
		'createdAt': json['createdAt'],
	};
}
export function ListCreatorCreationReviewsItemToJSON(value?: ListCreatorCreationReviewsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rating': value.rating,
		'body': value.body,
		'buyerName': value.buyerName,
		'creatorReply': value.creatorReply,
		'creatorRepliedAt': value.creatorRepliedAt,
		'hidden': value.hidden,
		'reported': value.reported,
		'createdAt': value.createdAt,
	};
}
