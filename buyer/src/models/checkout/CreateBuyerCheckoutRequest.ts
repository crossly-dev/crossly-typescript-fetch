import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCheckoutRequestGift,
  CreateBuyerCheckoutRequestGiftFromJSON,
  CreateBuyerCheckoutRequestGiftFromJSONTyped,
  CreateBuyerCheckoutRequestGiftToJSON,
} from './CreateBuyerCheckoutRequestGift.ts';
import {
  CreateBuyerCheckoutRequestPickupPoint,
  CreateBuyerCheckoutRequestPickupPointFromJSON,
  CreateBuyerCheckoutRequestPickupPointFromJSONTyped,
  CreateBuyerCheckoutRequestPickupPointToJSON,
} from './CreateBuyerCheckoutRequestPickupPoint.ts';
import {
  CreateBuyerCheckoutRequestShipTo,
  CreateBuyerCheckoutRequestShipToFromJSON,
  CreateBuyerCheckoutRequestShipToFromJSONTyped,
  CreateBuyerCheckoutRequestShipToToJSON,
} from './CreateBuyerCheckoutRequestShipTo.ts';

export interface CreateBuyerCheckoutRequest {
  listingSlug: string;
  /**
   * A method the buyer already saved. NOT card data — see the file header.
   */
  paymentMethodId: string;
  /**
   * The option to buy, on a listing with options (GET /api/v1/buyer/catalog/listings/:slug `variants[].id`).
   * Required there: refused (400, `details.options`) naming the options when it is missing or no longer offered.
   */
  listingVariantId?: string;
  quantity?: any | null;
  /**
   * V9: 'direct' skips a seller-required authentication on an eligible item; 'add' buys one (fee in the quote).
   */
  authentication?: CreateBuyerCheckoutRequestAuthenticationEnum;
  /**
   * V15: a protection plan id offered for the item (from the quote's protectionOptions); the premium is added to the charge.
   */
  protectionPlanId?: string;
  gift?: CreateBuyerCheckoutRequestGift;
  shipTo?: CreateBuyerCheckoutRequestShipTo;
  localPickup?: boolean;
  /**
   * Shipping service id (e.g. `standard`, `expedited`) from
   * `GET /api/v1/buyer/catalog/listings/:slug/shipping` (or the shop
   * product-page quote). Omitted = the cheapest service. An id the seller
   * does not offer to `shipTo.country` is refused with a 400 before anything
   * is charged.
   */
  shippingServiceId?: string;
  pickupPoint?: CreateBuyerCheckoutRequestPickupPoint;
  /**
   * Refuse if the delivered total exceeds this.
   * 
   * The caller's own ceiling, checked against the real quote before anything
   * is charged. Distinct from the key's spend cap: this one is about THIS
   * purchase being worth making — an automated buyer that saw $40 on a monitor
   * and arrives to find $95 of shipping should not buy it, and should not have
   * to discover that from a receipt.
   */
  maxTotalCents?: any | null;
  /**
   * Pay in this currency instead of US dollars (ISO 4217, e.g. 'eur'). The
   * card is charged the quote's exact converted total (incl. a 3% conversion
   * charge) at the rate quoted inside this same request. maxTotalCents and
   * every spend cap stay in USD cents. Refused (422 currency_unavailable)
   * rather than silently charged in USD when it cannot be honoured.
   */
  payInCurrency?: string;
}

export enum CreateBuyerCheckoutRequestAuthenticationEnum {
  Direct = 'direct',
  Add = 'add'
}

export function CreateBuyerCheckoutRequestFromJSON(json: any): CreateBuyerCheckoutRequest {
  return CreateBuyerCheckoutRequestFromJSONTyped(json, false);
}

export function CreateBuyerCheckoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'paymentMethodId': json['paymentMethodId'],
    'listingVariantId': !exists(json, 'listingVariantId') ? undefined : json['listingVariantId'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'authentication': !exists(json, 'authentication') ? undefined : json['authentication'],
    'protectionPlanId': !exists(json, 'protectionPlanId') ? undefined : json['protectionPlanId'],
    'gift': !exists(json, 'gift') ? undefined : CreateBuyerCheckoutRequestGiftFromJSON(json['gift']),
    'shipTo': !exists(json, 'shipTo') ? undefined : CreateBuyerCheckoutRequestShipToFromJSON(json['shipTo']),
    'localPickup': !exists(json, 'localPickup') ? undefined : json['localPickup'],
    'shippingServiceId': !exists(json, 'shippingServiceId') ? undefined : json['shippingServiceId'],
    'pickupPoint': !exists(json, 'pickupPoint') ? undefined : CreateBuyerCheckoutRequestPickupPointFromJSON(json['pickupPoint']),
    'maxTotalCents': !exists(json, 'maxTotalCents') ? undefined : json['maxTotalCents'],
    'payInCurrency': !exists(json, 'payInCurrency') ? undefined : json['payInCurrency'],
  };
}

export function CreateBuyerCheckoutRequestToJSON(value?: CreateBuyerCheckoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
    'paymentMethodId': value.paymentMethodId,
    'listingVariantId': value.listingVariantId,
    'quantity': value.quantity,
    'authentication': value.authentication,
    'protectionPlanId': value.protectionPlanId,
    'gift': CreateBuyerCheckoutRequestGiftToJSON(value.gift),
    'shipTo': CreateBuyerCheckoutRequestShipToToJSON(value.shipTo),
    'localPickup': value.localPickup,
    'shippingServiceId': value.shippingServiceId,
    'pickupPoint': CreateBuyerCheckoutRequestPickupPointToJSON(value.pickupPoint),
    'maxTotalCents': value.maxTotalCents,
    'payInCurrency': value.payInCurrency,
  };
}

