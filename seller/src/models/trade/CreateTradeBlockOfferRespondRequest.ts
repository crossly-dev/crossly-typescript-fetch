import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockOfferRespondRequest {
  action: string;
  stripePaymentMethodId?: string | null;
  cashCents?: any | null;
  cashPayer?: CreateTradeBlockOfferRespondRequestCashPayerEnum;
  note?: string | null;
}

export enum CreateTradeBlockOfferRespondRequestCashPayerEnum {
  Responder = 'responder',
  Poster = 'poster'
}

export function CreateTradeBlockOfferRespondRequestFromJSON(json: any): CreateTradeBlockOfferRespondRequest {
  return CreateTradeBlockOfferRespondRequestFromJSONTyped(json, false);
}

export function CreateTradeBlockOfferRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockOfferRespondRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'stripePaymentMethodId': !exists(json, 'stripePaymentMethodId') ? undefined : json['stripePaymentMethodId'],
    'cashCents': !exists(json, 'cashCents') ? undefined : json['cashCents'],
    'cashPayer': !exists(json, 'cashPayer') ? undefined : json['cashPayer'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateTradeBlockOfferRespondRequestToJSON(value?: CreateTradeBlockOfferRespondRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'stripePaymentMethodId': value.stripePaymentMethodId,
    'cashCents': value.cashCents,
    'cashPayer': value.cashPayer,
    'note': value.note,
  };
}

