import { CreateVaultMarketPredictionCommentResponseAuthor, CreateVaultMarketPredictionCommentResponseAuthorFromJSON, CreateVaultMarketPredictionCommentResponseAuthorToJSON } from './CreateVaultMarketPredictionCommentResponseAuthor.ts';
export interface CreateVaultMarketPredictionCommentResponse {
	id: string;
	marketId?: string | null;
	seriesId?: string | null;
	parentId?: string | null;
	body: string;
	status: CreateVaultMarketPredictionCommentResponseStatusEnum;
	author: CreateVaultMarketPredictionCommentResponseAuthor;
	mine: boolean;
	createdAt: string;
	editedAt?: string | null;
}
export enum CreateVaultMarketPredictionCommentResponseStatusEnum {
	Visible = 'visible',
	Removed = 'removed',
	Hidden = 'hidden'
}
export function CreateVaultMarketPredictionCommentResponseFromJSON(json: any): CreateVaultMarketPredictionCommentResponse {
	return CreateVaultMarketPredictionCommentResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionCommentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionCommentResponse {
	if (json == null) return json;
	return {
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
export function CreateVaultMarketPredictionCommentResponseToJSON(value?: CreateVaultMarketPredictionCommentResponse | null): any {
	if (value == null) return value;
	return {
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
