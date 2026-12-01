import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalRequestShipTo,
  CreateBuyerCatalogListingRentalRequestShipToFromJSON,
  CreateBuyerCatalogListingRentalRequestShipToFromJSONTyped,
  CreateBuyerCatalogListingRentalRequestShipToToJSON,
} from './CreateBuyerCatalogListingRentalRequestShipTo.ts';

export interface CreateBuyerCatalogListingRentalRequest {
  startDate: string;
  days: number;
  shipTo?: CreateBuyerCatalogListingRentalRequestShipTo;
  addressId?: string;
  /**
   * 1129: buy the deposit down with the seller's damage waiver.
   */
  damageWaiver?: boolean;
  fulfilment?: CreateBuyerCatalogListingRentalRequestFulfilmentEnum;
  /**
   * A discount code (track D validates it against the `rentals` scope).
   */
  code?: string | null;
}

export enum CreateBuyerCatalogListingRentalRequestFulfilmentEnum {
  Ship = 'ship',
  Pickup = 'pickup'
}

export function CreateBuyerCatalogListingRentalRequestFromJSON(json: any): CreateBuyerCatalogListingRentalRequest {
  return CreateBuyerCatalogListingRentalRequestFromJSONTyped(json, false);
}

export function CreateBuyerCatalogListingRentalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startDate': json['startDate'],
    'days': json['days'],
    'shipTo': !exists(json, 'shipTo') ? undefined : CreateBuyerCatalogListingRentalRequestShipToFromJSON(json['shipTo']),
    'addressId': !exists(json, 'addressId') ? undefined : json['addressId'],
    'damageWaiver': !exists(json, 'damageWaiver') ? undefined : json['damageWaiver'],
    'fulfilment': !exists(json, 'fulfilment') ? undefined : json['fulfilment'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateBuyerCatalogListingRentalRequestToJSON(value?: CreateBuyerCatalogListingRentalRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startDate': value.startDate,
    'days': value.days,
    'shipTo': CreateBuyerCatalogListingRentalRequestShipToToJSON(value.shipTo),
    'addressId': value.addressId,
    'damageWaiver': value.damageWaiver,
    'fulfilment': value.fulfilment,
    'code': value.code,
  };
}

