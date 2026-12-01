import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartQuoteResponseData {
  kind: string;
  itemsTotalCents: number;
  shippingCents: number;
  taxCents: number;
  totalCents: number;
  currency: string;
  /**
   * Lines being collected in person, so a summary can name what ships free.
   */
  pickupCartItemIds: Array<string>;
  /**
   * False means there is no saved delivery address, so `taxCents` is a floor
   * rather than a final figure — not that tax is zero.
   */
  taxComplete: boolean;
  /**
   * Import duties + taxes + fees for parcels crossing a border, charged now when dutiesStatus is 'included'.
   */
  dutiesCents?: number | null;
  dutiesStatus?: CreateBuyerCartQuoteResponseDataDutiesStatusEnum;
  /**
   * Set when a parcel ships DDU: the carrier or customs may charge import duties/taxes on delivery.
   */
  dutiesNotice?: string | null;
  /**
   * Per seller user id: every shipping service the buyer could pick (Standard,
   * Expedited, an international service), priced as it would be charged.
   * Optional so an older inner checkout still parses.
   */
  shippingOptions?: { [key: string]: any; } | null;
  /**
   * Per seller user id: the service this quote charged.
   */
  shippingServiceBySeller?: { [key: string]: any; } | null;
  shippingDestinationCountry?: string | null;
}

export enum CreateBuyerCartQuoteResponseDataDutiesStatusEnum {
  None = 'none',
  Included = 'included',
  Unavailable = 'unavailable'
}

export function CreateBuyerCartQuoteResponseDataFromJSON(json: any): CreateBuyerCartQuoteResponseData {
  return CreateBuyerCartQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerCartQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'itemsTotalCents': json['itemsTotalCents'],
    'shippingCents': json['shippingCents'],
    'taxCents': json['taxCents'],
    'totalCents': json['totalCents'],
    'currency': json['currency'],
    'pickupCartItemIds': json['pickupCartItemIds'],
    'taxComplete': json['taxComplete'],
    'dutiesCents': !exists(json, 'dutiesCents') ? undefined : json['dutiesCents'],
    'dutiesStatus': !exists(json, 'dutiesStatus') ? undefined : json['dutiesStatus'],
    'dutiesNotice': !exists(json, 'dutiesNotice') ? undefined : json['dutiesNotice'],
    'shippingOptions': !exists(json, 'shippingOptions') ? undefined : json['shippingOptions'],
    'shippingServiceBySeller': !exists(json, 'shippingServiceBySeller') ? undefined : json['shippingServiceBySeller'],
    'shippingDestinationCountry': !exists(json, 'shippingDestinationCountry') ? undefined : json['shippingDestinationCountry'],
  };
}

export function CreateBuyerCartQuoteResponseDataToJSON(value?: CreateBuyerCartQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'itemsTotalCents': value.itemsTotalCents,
    'shippingCents': value.shippingCents,
    'taxCents': value.taxCents,
    'totalCents': value.totalCents,
    'currency': value.currency,
    'pickupCartItemIds': value.pickupCartItemIds,
    'taxComplete': value.taxComplete,
    'dutiesCents': value.dutiesCents,
    'dutiesStatus': value.dutiesStatus,
    'dutiesNotice': value.dutiesNotice,
    'shippingOptions': value.shippingOptions,
    'shippingServiceBySeller': value.shippingServiceBySeller,
    'shippingDestinationCountry': value.shippingDestinationCountry,
  };
}

