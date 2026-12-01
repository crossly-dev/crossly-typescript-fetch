import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockPostOfferRequestFromItems,
  CreateTradeBlockPostOfferRequestFromItemsFromJSON,
  CreateTradeBlockPostOfferRequestFromItemsFromJSONTyped,
  CreateTradeBlockPostOfferRequestFromItemsToJSON,
} from './CreateTradeBlockPostOfferRequestFromItems.ts';

export interface CreateTradeBlockPostOfferRequest {
  proposerStripePaymentMethodId?: string | null;
  cashCents?: any | null;
  cashPayer?: CreateTradeBlockPostOfferRequestCashPayerEnum;
  note?: string | null;
  fromItems?: Array<CreateTradeBlockPostOfferRequestFromItems>;
  toItems?: Array<CreateTradeBlockPostOfferRequestFromItems>;
}

export enum CreateTradeBlockPostOfferRequestCashPayerEnum {
  Responder = 'responder',
  Poster = 'poster'
}

export function CreateTradeBlockPostOfferRequestFromJSON(json: any): CreateTradeBlockPostOfferRequest {
  return CreateTradeBlockPostOfferRequestFromJSONTyped(json, false);
}

export function CreateTradeBlockPostOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockPostOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proposerStripePaymentMethodId': !exists(json, 'proposerStripePaymentMethodId') ? undefined : json['proposerStripePaymentMethodId'],
    'cashCents': !exists(json, 'cashCents') ? undefined : json['cashCents'],
    'cashPayer': !exists(json, 'cashPayer') ? undefined : json['cashPayer'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'fromItems': !exists(json, 'fromItems') ? undefined : ((json['fromItems'] as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsFromJSON)),
    'toItems': !exists(json, 'toItems') ? undefined : ((json['toItems'] as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsFromJSON)),
  };
}

export function CreateTradeBlockPostOfferRequestToJSON(value?: CreateTradeBlockPostOfferRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proposerStripePaymentMethodId': value.proposerStripePaymentMethodId,
    'cashCents': value.cashCents,
    'cashPayer': value.cashPayer,
    'note': value.note,
    'fromItems': value.fromItems === undefined ? undefined : ((value.fromItems as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsToJSON)),
    'toItems': value.toItems === undefined ? undefined : ((value.toItems as Array<any>).map(CreateTradeBlockPostOfferRequestFromItemsToJSON)),
  };
}

