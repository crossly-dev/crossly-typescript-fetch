import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRespondRequest {
  action: CreateOfferRespondRequestActionEnum;
  /**
   * Required when action is "counter". Your asking price for the set.
   */
  counterCents?: number;
}

export enum CreateOfferRespondRequestActionEnum {
  Accept = 'accept',
  Decline = 'decline',
  Counter = 'counter'
}

export function CreateOfferRespondRequestFromJSON(json: any): CreateOfferRespondRequest {
  return CreateOfferRespondRequestFromJSONTyped(json, false);
}

export function CreateOfferRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRespondRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'counterCents': !exists(json, 'counterCents') ? undefined : json['counterCents'],
  };
}

export function CreateOfferRespondRequestToJSON(value?: CreateOfferRespondRequest | null): any {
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

