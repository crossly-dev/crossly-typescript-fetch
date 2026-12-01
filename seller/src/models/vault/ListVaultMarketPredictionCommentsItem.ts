import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionCommentResponse,
  CreateVaultMarketPredictionCommentResponseFromJSON,
  CreateVaultMarketPredictionCommentResponseFromJSONTyped,
  CreateVaultMarketPredictionCommentResponseToJSON,
} from './CreateVaultMarketPredictionCommentResponse.ts';
import {
  CreateVaultMarketPredictionCommentResponseAuthor,
  CreateVaultMarketPredictionCommentResponseAuthorFromJSON,
  CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped,
  CreateVaultMarketPredictionCommentResponseAuthorToJSON,
} from './CreateVaultMarketPredictionCommentResponseAuthor.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'replies': ((json['replies'] as Array<any>).map(CreateVaultMarketPredictionCommentResponseFromJSON)),
    'id': json['id'],
    'marketId': !exists(json, 'marketId') ? undefined : json['marketId'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'body': json['body'],
    'status': json['status'],
    'author': CreateVaultMarketPredictionCommentResponseAuthorFromJSON(json['author']),
    'mine': json['mine'],
    'createdAt': json['createdAt'],
    'editedAt': !exists(json, 'editedAt') ? undefined : json['editedAt'],
  };
}

export function ListVaultMarketPredictionCommentsItemToJSON(value?: ListVaultMarketPredictionCommentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

