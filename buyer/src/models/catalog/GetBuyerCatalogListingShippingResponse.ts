import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCatalogListingShippingResponseInternational,
  GetBuyerCatalogListingShippingResponseInternationalFromJSON,
  GetBuyerCatalogListingShippingResponseInternationalFromJSONTyped,
  GetBuyerCatalogListingShippingResponseInternationalToJSON,
} from './GetBuyerCatalogListingShippingResponseInternational.ts';
import {
  GetBuyerCatalogListingShippingResponseServices,
  GetBuyerCatalogListingShippingResponseServicesFromJSON,
  GetBuyerCatalogListingShippingResponseServicesFromJSONTyped,
  GetBuyerCatalogListingShippingResponseServicesToJSON,
} from './GetBuyerCatalogListingShippingResponseServices.ts';

export interface GetBuyerCatalogListingShippingResponse {
  cents?: number | null;
  kind?: string | null;
  quantity: number;
  carrier?: string | null;
  service?: string | null;
  cached: boolean;
  freeShippingThresholdCents?: number | null;
  destinationCountry?: string | null;
  shipsToCountry: boolean;
  noShipReason?: string | null;
  /**
   * Why it doesn't ship here, as the buyer should read it; null when it does.
   */
  noShipMessage?: string | null;
  /**
   * The seller's ship-to rule that decided a refusal; null when none did.
   */
  rule?: { [key: string]: any; } | null;
  /**
   * True when a fuller address (ZIP / postcode) could change the answer.
   */
  partial: boolean;
  services: Array<GetBuyerCatalogListingShippingResponseServices>;
  defaultServiceId?: string | null;
  /**
   * Buyer pays: calculated: no live label rate for this destination yet (give a ZIP); `cents` is null.
   */
  calculatedAtCheckout?: boolean | null;
  international: GetBuyerCatalogListingShippingResponseInternational;
  importChargesNote: boolean;
}

export function GetBuyerCatalogListingShippingResponseFromJSON(json: any): GetBuyerCatalogListingShippingResponse {
  return GetBuyerCatalogListingShippingResponseFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingShippingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingShippingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'quantity': json['quantity'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'cached': json['cached'],
    'freeShippingThresholdCents': !exists(json, 'freeShippingThresholdCents') ? undefined : json['freeShippingThresholdCents'],
    'destinationCountry': !exists(json, 'destinationCountry') ? undefined : json['destinationCountry'],
    'shipsToCountry': json['shipsToCountry'],
    'noShipReason': !exists(json, 'noShipReason') ? undefined : json['noShipReason'],
    'noShipMessage': !exists(json, 'noShipMessage') ? undefined : json['noShipMessage'],
    'rule': !exists(json, 'rule') ? undefined : json['rule'],
    'partial': json['partial'],
    'services': ((json['services'] as Array<any>).map(GetBuyerCatalogListingShippingResponseServicesFromJSON)),
    'defaultServiceId': !exists(json, 'defaultServiceId') ? undefined : json['defaultServiceId'],
    'calculatedAtCheckout': !exists(json, 'calculatedAtCheckout') ? undefined : json['calculatedAtCheckout'],
    'international': GetBuyerCatalogListingShippingResponseInternationalFromJSON(json['international']),
    'importChargesNote': json['importChargesNote'],
  };
}

export function GetBuyerCatalogListingShippingResponseToJSON(value?: GetBuyerCatalogListingShippingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'kind': value.kind,
    'quantity': value.quantity,
    'carrier': value.carrier,
    'service': value.service,
    'cached': value.cached,
    'freeShippingThresholdCents': value.freeShippingThresholdCents,
    'destinationCountry': value.destinationCountry,
    'shipsToCountry': value.shipsToCountry,
    'noShipReason': value.noShipReason,
    'noShipMessage': value.noShipMessage,
    'rule': value.rule,
    'partial': value.partial,
    'services': ((value.services as Array<any>).map(GetBuyerCatalogListingShippingResponseServicesToJSON)),
    'defaultServiceId': value.defaultServiceId,
    'calculatedAtCheckout': value.calculatedAtCheckout,
    'international': GetBuyerCatalogListingShippingResponseInternationalToJSON(value.international),
    'importChargesNote': value.importChargesNote,
  };
}

