import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxOfferRequest {
  action: CreateInboxOfferRequestActionEnum;
  counterAmount?: number;
}

export enum CreateInboxOfferRequestActionEnum {
  Accept = 'accept',
  Decline = 'decline',
  Counter = 'counter'
}

export function CreateInboxOfferRequestFromJSON(json: any): CreateInboxOfferRequest {
  return CreateInboxOfferRequestFromJSONTyped(json, false);
}

export function CreateInboxOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'counterAmount': !exists(json, 'counterAmount') ? undefined : json['counterAmount'],
  };
}

export function CreateInboxOfferRequestToJSON(value?: CreateInboxOfferRequest | null): any {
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

