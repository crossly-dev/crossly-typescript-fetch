import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerVaultMarketPredictionCommentsItemReplies,
  ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSON,
  ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSONTyped,
  ListBuyerVaultMarketPredictionCommentsItemRepliesToJSON,
} from './ListBuyerVaultMarketPredictionCommentsItemReplies.ts';
import {
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSON,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorFromJSONTyped,
  ListBuyerVaultMarketPredictionCommentsItemRepliesAuthorToJSON,
} from './ListBuyerVaultMarketPredictionCommentsItemRepliesAuthor.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'replies': ((json['replies'] as Array<any>).map(ListBuyerVaultMarketPredictionCommentsItemRepliesFromJSON)),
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

export function ListBuyerVaultMarketPredictionCommentsItemToJSON(value?: ListBuyerVaultMarketPredictionCommentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

