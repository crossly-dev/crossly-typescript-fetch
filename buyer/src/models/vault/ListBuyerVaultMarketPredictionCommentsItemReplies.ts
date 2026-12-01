import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON,
} from './ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor.ts';

export interface ListBuyerVaultMarketPredictionCommentsItemReplies {
  id: string;
  marketId?: string | null;
  seriesId?: string | null;
  parentId?: string | null;
  body: string;
  status: ListBuyerVaultMarketPredictionCommentsItemRepliesStatusEnum;
  author: ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor;
  mine: boolean;
  createdAt: string;
  editedAt?: string | null;
}

export enum ListBuyerVaultMarketPredictionCommentsItemRepliesStatusEnum {
  Visible = 'visible',
  Removed = 'removed',
  Hidden = 'hidden'
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSON(json: any): ListBuyerVaultMarketPredictionCommentsItemReplies {
  return ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketPredictionCommentsItemReplies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'marketId': !exists(json, 'marketId') ? undefined : json['marketId'],
    'seriesId': !exists(json, 'seriesId') ? undefined : json['seriesId'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'body': json['body'],
    'status': json['status'],
    'author': ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON(json['author']),
    'mine': json['mine'],
    'createdAt': json['createdAt'],
    'editedAt': !exists(json, 'editedAt') ? undefined : json['editedAt'],
  };
}

export function ListBuyerVaultMarketPredictionCommentsItemRepliesToJSON(value?: ListBuyerVaultMarketPredictionCommentsItemReplies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

