import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxConversationOfferActionRequest {
  action: CreateInboxConversationOfferActionRequestActionEnum;
  counterAmount?: any | null;
}

export enum CreateInboxConversationOfferActionRequestActionEnum {
  Accept = 'accept',
  Decline = 'decline',
  Counter = 'counter'
}

export function CreateInboxConversationOfferActionRequestFromJSON(json: any): CreateInboxConversationOfferActionRequest {
  return CreateInboxConversationOfferActionRequestFromJSONTyped(json, false);
}

export function CreateInboxConversationOfferActionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationOfferActionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'counterAmount': !exists(json, 'counterAmount') ? undefined : json['counterAmount'],
  };
}

export function CreateInboxConversationOfferActionRequestToJSON(value?: CreateInboxConversationOfferActionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'counterAmount': value.counterAmount,
  };
}

