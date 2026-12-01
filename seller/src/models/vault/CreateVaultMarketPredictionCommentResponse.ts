import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPredictionCommentResponseAuthor,
  CreateVaultMarketPredictionCommentResponseAuthorFromJSON,
  CreateVaultMarketPredictionCommentResponseAuthorFromJSONTyped,
  CreateVaultMarketPredictionCommentResponseAuthorToJSON,
} from './CreateVaultMarketPredictionCommentResponseAuthor.ts';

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
    'author': CreateVaultMarketPredictionCommentResponseAuthorFromJSON(json['author']),
    'mine': json['mine'],
    'createdAt': json['createdAt'],
    'editedAt': !exists(json, 'editedAt') ? undefined : json['editedAt'],
  };
}

export function CreateVaultMarketPredictionCommentResponseToJSON(value?: CreateVaultMarketPredictionCommentResponse | null): any {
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
    'author': CreateVaultMarketPredictionCommentResponseAuthorToJSON(value.author),
    'mine': value.mine,
    'createdAt': value.createdAt,
    'editedAt': value.editedAt,
  };
}

