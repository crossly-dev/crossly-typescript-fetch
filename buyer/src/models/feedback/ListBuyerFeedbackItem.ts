export interface ListBuyerFeedbackItem {
	id: string;
	rating: number;
	createdAt: string;
	body?: string | null;
	revisedAt?: string | null;
	sellerReply?: string | null;
	sellerRepliedAt?: string | null;
	sellerName?: string | null;
	itemTitle?: string | null;
	ratingAsDescribed?: number | null;
	ratingCommunication?: number | null;
	ratingShipSpeed?: number | null;
	ratingShipCost?: number | null;
}
export function ListBuyerFeedbackItemFromJSON(json: any): ListBuyerFeedbackItem {
	return ListBuyerFeedbackItemFromJSONTyped(json, false);
}
export function ListBuyerFeedbackItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerFeedbackItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rating': json['rating'],
		'createdAt': json['createdAt'],
		'body': json['body'] ?? undefined,
		'revisedAt': json['revisedAt'] ?? undefined,
		'sellerReply': json['sellerReply'] ?? undefined,
		'sellerRepliedAt': json['sellerRepliedAt'] ?? undefined,
		'sellerName': json['sellerName'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'ratingAsDescribed': json['ratingAsDescribed'] ?? undefined,
		'ratingCommunication': json['ratingCommunication'] ?? undefined,
		'ratingShipSpeed': json['ratingShipSpeed'] ?? undefined,
		'ratingShipCost': json['ratingShipCost'] ?? undefined,
	};
}
export function ListBuyerFeedbackItemToJSON(value?: ListBuyerFeedbackItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rating': value.rating,
		'createdAt': value.createdAt,
		'body': value.body,
		'revisedAt': value.revisedAt,
		'sellerReply': value.sellerReply,
		'sellerRepliedAt': value.sellerRepliedAt,
		'sellerName': value.sellerName,
		'itemTitle': value.itemTitle,
		'ratingAsDescribed': value.ratingAsDescribed,
		'ratingCommunication': value.ratingCommunication,
		'ratingShipSpeed': value.ratingShipSpeed,
		'ratingShipCost': value.ratingShipCost,
	};
}
