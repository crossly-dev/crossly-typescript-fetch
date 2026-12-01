import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionActRequest {
  type: CreateBuyerAgentSessionActRequestTypeEnum;
  slug?: string;
  amountCents?: number;
}

export enum CreateBuyerAgentSessionActRequestTypeEnum {
  Price = 'price',
  Offer = 'offer',
  Cart = 'cart',
  Buy = 'buy',
  Save = 'save',
  Alert = 'alert',
  Registry = 'registry',
  OfferConfirm = 'offer_confirm'
}

export function CreateBuyerAgentSessionActRequestFromJSON(json: any): CreateBuyerAgentSessionActRequest {
  return CreateBuyerAgentSessionActRequestFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
  };
}

export function CreateBuyerAgentSessionActRequestToJSON(value?: CreateBuyerAgentSessionActRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'slug': value.slug,
    'amountCents': value.amountCents,
  };
}

