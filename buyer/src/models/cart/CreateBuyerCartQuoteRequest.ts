import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartQuoteRequest {
  /**
   * Seller user id → shipping service id (from a previous quote's shippingOptions).
   */
  shippingServiceBySeller?: { [key: string]: any; };
  /**
   * A gift off a registry (GET /v1/buyer/registry/:token): ships to the registrant, whose address is never returned.
   */
  registryToken?: string;
}

export function CreateBuyerCartQuoteRequestFromJSON(json: any): CreateBuyerCartQuoteRequest {
  return CreateBuyerCartQuoteRequestFromJSONTyped(json, false);
}

export function CreateBuyerCartQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shippingServiceBySeller': !exists(json, 'shippingServiceBySeller') ? undefined : json['shippingServiceBySeller'],
    'registryToken': !exists(json, 'registryToken') ? undefined : json['registryToken'],
  };
}

export function CreateBuyerCartQuoteRequestToJSON(value?: CreateBuyerCartQuoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shippingServiceBySeller': value.shippingServiceBySeller,
    'registryToken': value.registryToken,
  };
}

