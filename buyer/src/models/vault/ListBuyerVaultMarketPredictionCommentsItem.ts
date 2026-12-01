import { ListBuyerVaultMarketPredictionCommentsItemReplies, ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSON, ListBuyerVaultMarketPredictionCommentsItemRepliesToJSON } from './ListBuyerVaultMarketPredictionCommentsItemReplies.ts';
import { ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor, ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON, ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON } from './ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor.ts';
export interface ListBuyerVaultMarketPredictionCommentsItem {
	replies: Array<ListBuyerVaultMarketPredictionCommentsItemReplies>;
	id: string;
	marketId?: string | null;
	seriesId?: string | null;
	parentId?: string | null;
	body: string;
	status: ListBuyerVaultMarketPredictionCommentsItemStatusEnum;
	author: ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor;
	mine: boolean;
	createdAt: string;
	editedAt?: string | null;
}
export enum ListBuyerVaultMarketPredictionCommentsItemStatusEnum {
	Visible = 'visible',
	Removed = 'removed',
	Hidden = 'hidden'
}
export function ListBuyerVaultMarketPredictionCommentsItemFromJSON(json: any): ListBuyerVaultMarketPredictionCommentsItem {
	return ListBuyerVaultMarketPredictionCommentsItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketPredictionCommentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionCommentsItem {
	if (json == null) return json;
	return {
		'replies': ((json['replies'] as Array<any>).map(ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSON)),
		'id': json['id'],
		'marketId': json['marketId'] ?? undefined,
		'seriesId': json['seriesId'] ?? undefined,
		'parentId': json['parentId'] ?? undefined,
		'body': json['body'],
		'status': json['status'],
		'author': ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON(json['author']),
		'mine': json['mine'],
		'createdAt': json['createdAt'],
		'editedAt': json['editedAt'] ?? undefined,
	};
}
export function ListBuyerVaultMarketPredictionCommentsItemToJSON(value?: ListBuyerVaultMarketPredictionCommentsItem | null): any {
	if (value == null) return value;
	return {
		'replies': ((value.replies as Array<any>).map(ListBuyerVaultMarketPredictionCommentsItemRepliesToJSON)),
		'id': value.id,
		'marketId': value.marketId,
		'seriesId': value.seriesId,
		'parentId': value.parentId,
		'body': value.body,
		'status': value.status,
		'author': ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON(value.author),
		'mine': value.mine,
		'createdAt': value.createdAt,
		'editedAt': value.editedAt,
	};
}
