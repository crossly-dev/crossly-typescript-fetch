import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorReviewReplyRequest {
  reply: string;
}

export function CreateCreatorReviewReplyRequestFromJSON(json: any): CreateCreatorReviewReplyRequest {
  return CreateCreatorReviewReplyRequestFromJSONTyped(json, false);
}

export function CreateCreatorReviewReplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorReviewReplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reply': json['reply'],
  };
}

export function CreateCreatorReviewReplyRequestToJSON(value?: CreateCreatorReviewReplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reply': value.reply,
  };
}

