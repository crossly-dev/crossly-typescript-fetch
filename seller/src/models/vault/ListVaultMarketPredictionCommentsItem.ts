import { CreateVaultMarketPredictionCommentResponse, CreateVaultMarketPredictionCommentResponseFromJSON, CreateVaultMarketPredictionCommentResponseToJSON } from './CreateVaultMarketPredictionCommentResponse.ts';
import { CreateVaultMarketPredictionCommentResponseAuthor, CreateVaultMarketPredictionCommentResponseAuthorFromJSON, CreateVaultMarketPredictionCommentResponseAuthorToJSON } from './CreateVaultMarketPredictionCommentResponseAuthor.ts';
export interface ListVaultMarketPredictionCommentsItem {
	replies: Array<CreateVaultMarketPredictionCommentResponse>;
	id: string;
	marketId?: string | null;
	seriesId?: string | null;
	parentId?: string | null;
	body: string;
	status: ListVaultMarketPredictionCommentsItemStatusEnum;
	author: CreateVaultMarketPredictionCommentResponseAuthor;
	mine: boolean;
	createdAt: string;
	editedAt?: string | null;
}
export enum ListVaultMarketPredictionCommentsItemStatusEnum {
	Visible = 'visible',
	Removed = 'removed',
	Hidden = 'hidden'
}
export function ListVaultMarketPredictionCommentsItemFromJSON(json: any): ListVaultMarketPredictionCommentsItem {
	return ListVaultMarketPredictionCommentsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionCommentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCommentsItem {
	if (json == null) return json;
	return {
		'replies': ((json['replies'] as Array<any>).map(CreateVaultMarketPredictionCommentResponseFromJSON)),
		'id': json['id'],
		'marketId': json['marketId'] ?? undefined,
		'seriesId': json['seriesId'] ?? undefined,
		'parentId': json['parentId'] ?? undefined,
		'body': json['body'],
		'status': json['status'],
		'author': CreateVaultMarketPredictionCommentResponseAuthorFromJSON(json['author']),
		'mine': json['mine'],
		'createdAt': json['createdAt'],
		'editedAt': json['editedAt'] ?? undefined,
	};
}
export function ListVaultMarketPredictionCommentsItemToJSON(value?: ListVaultMarketPredictionCommentsItem | null): any {
	if (value == null) return value;
	return {
		'replies': ((value.replies as Array<any>).map(CreateVaultMarketPredictionCommentResponseToJSON)),
		'id': value.id,
		'marketId': value.marketId,
		'seriesId': value.seriesId,
		'parentId': value.parentId,
		'body': value.body,
		'status': value.status,
		'author': CreateVaultMarketPredictionCommentResponseAuthorToJSON(value.author),
		'mine': value.mine,
		'createdAt': value.createdAt,
		'editedAt': value.editedAt,
	};
}
