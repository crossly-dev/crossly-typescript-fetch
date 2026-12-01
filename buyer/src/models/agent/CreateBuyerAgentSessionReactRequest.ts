import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionReactRequest {
  slug: string;
  reaction: CreateBuyerAgentSessionReactRequestReactionEnum;
}

export enum CreateBuyerAgentSessionReactRequestReactionEnum {
  Like = 'like',
  Dislike = 'dislike'
}

export function CreateBuyerAgentSessionReactRequestFromJSON(json: any): CreateBuyerAgentSessionReactRequest {
  return CreateBuyerAgentSessionReactRequestFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionReactRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionReactRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'reaction': json['reaction'],
  };
}

export function CreateBuyerAgentSessionReactRequestToJSON(value?: CreateBuyerAgentSessionReactRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'reaction': value.reaction,
  };
}

