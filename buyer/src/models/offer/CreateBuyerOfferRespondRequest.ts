import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOfferRespondRequest {
  /**
   * Your answer.
   */
  action: CreateBuyerOfferRespondRequestActionEnum;
  /**
   * Required to counter: your price in cents.
   */
  counterCents?: number;
}

export enum CreateBuyerOfferRespondRequestActionEnum {
  Accept = 'accept',
  Decline = 'decline',
  Counter = 'counter'
}

export function CreateBuyerOfferRespondRequestFromJSON(json: any): CreateBuyerOfferRespondRequest {
  return CreateBuyerOfferRespondRequestFromJSONTyped(json, false);
}

export function CreateBuyerOfferRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRespondRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'counterCents': !exists(json, 'counterCents') ? undefined : json['counterCents'],
  };
}

export function CreateBuyerOfferRespondRequestToJSON(value?: CreateBuyerOfferRespondRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'counterCents': value.counterCents,
  };
}

