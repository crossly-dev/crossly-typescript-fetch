import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontReviewsItemReply {
  body: string;
  at: string;
  editedAt?: string | null;
}

export function ListStorefrontReviewsItemReplyFromJSON(json: any): ListStorefrontReviewsItemReply {
  return ListStorefrontReviewsItemReplyFromJSONTyped(json, false);
}

export function ListStorefrontReviewsItemReplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontReviewsItemReply {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'body': json['body'],
    'at': json['at'],
    'editedAt': !exists(json, 'editedAt') ? undefined : json['editedAt'],
  };
}

export function ListStorefrontReviewsItemReplyToJSON(value?: ListStorefrontReviewsItemReply | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'body': value.body,
    'at': value.at,
    'editedAt': value.editedAt,
  };
}

