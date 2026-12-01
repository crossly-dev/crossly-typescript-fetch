import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionActResponseLinks,
  CreateBuyerAgentSessionActResponseLinksFromJSON,
  CreateBuyerAgentSessionActResponseLinksFromJSONTyped,
  CreateBuyerAgentSessionActResponseLinksToJSON,
} from './CreateBuyerAgentSessionActResponseLinks.ts';
import {
  CreateBuyerAgentSessionActResponseNavigate,
  CreateBuyerAgentSessionActResponseNavigateFromJSON,
  CreateBuyerAgentSessionActResponseNavigateFromJSONTyped,
  CreateBuyerAgentSessionActResponseNavigateToJSON,
} from './CreateBuyerAgentSessionActResponseNavigate.ts';
import {
  CreateBuyerAgentSessionActResponsePayment,
  CreateBuyerAgentSessionActResponsePaymentFromJSON,
  CreateBuyerAgentSessionActResponsePaymentFromJSONTyped,
  CreateBuyerAgentSessionActResponsePaymentToJSON,
} from './CreateBuyerAgentSessionActResponsePayment.ts';
import {
  CreateBuyerAgentSessionActResponseQuote,
  CreateBuyerAgentSessionActResponseQuoteFromJSON,
  CreateBuyerAgentSessionActResponseQuoteFromJSONTyped,
  CreateBuyerAgentSessionActResponseQuoteToJSON,
} from './CreateBuyerAgentSessionActResponseQuote.ts';

export interface CreateBuyerAgentSessionActResponse {
  quote?: CreateBuyerAgentSessionActResponseQuote | null;
  completeWith?: string | null;
  ok: boolean;
  message: string;
  card?: CreateBuyerAgentSessionActResponseQuote | null;
  payment?: CreateBuyerAgentSessionActResponsePayment | null;
  /**
   * Buttons to shop pages (an order, the cart, a seller's shop) — paths inside /shop only.
   */
  links?: Array<CreateBuyerAgentSessionActResponseLinks> | null;
  navigate?: CreateBuyerAgentSessionActResponseNavigate | null;
}

export function CreateBuyerAgentSessionActResponseFromJSON(json: any): CreateBuyerAgentSessionActResponse {
  return CreateBuyerAgentSessionActResponseFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionActResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionActResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quote': !exists(json, 'quote') ? undefined : CreateBuyerAgentSessionActResponseQuoteFromJSON(json['quote']),
    'completeWith': !exists(json, 'completeWith') ? undefined : json['completeWith'],
    'ok': json['ok'],
    'message': json['message'],
    'card': !exists(json, 'card') ? undefined : CreateBuyerAgentSessionActResponseQuoteFromJSON(json['card']),
    'payment': !exists(json, 'payment') ? undefined : CreateBuyerAgentSessionActResponsePaymentFromJSON(json['payment']),
    'links': !exists(json, 'links') ? undefined : (json['links'] === null ? null : (json['links'] as Array<any>).map(CreateBuyerAgentSessionActResponseLinksFromJSON)),
    'navigate': !exists(json, 'navigate') ? undefined : CreateBuyerAgentSessionActResponseNavigateFromJSON(json['navigate']),
  };
}

export function CreateBuyerAgentSessionActResponseToJSON(value?: CreateBuyerAgentSessionActResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quote': CreateBuyerAgentSessionActResponseQuoteToJSON(value.quote),
    'completeWith': value.completeWith,
    'ok': value.ok,
    'message': value.message,
    'card': CreateBuyerAgentSessionActResponseQuoteToJSON(value.card),
    'payment': CreateBuyerAgentSessionActResponsePaymentToJSON(value.payment),
    'links': value.links === undefined ? undefined : (value.links === null ? null : (value.links as Array<any>).map(CreateBuyerAgentSessionActResponseLinksToJSON)),
    'navigate': CreateBuyerAgentSessionActResponseNavigateToJSON(value.navigate),
  };
}

