import { exists, mapValues } from '../../runtime.ts';
export interface CreateGeoLocationCheckResponseServices {
  id: string;
  name: string;
  costType: CreateGeoLocationCheckResponseServicesCostTypeEnum;
  flatRateCents?: number | null;
  additionalItemCents?: number | null;
  /**
   * Transit business days (handling time is added separately).
   */
  minDays?: number | null;
  maxDays?: number | null;
  speed?: CreateGeoLocationCheckResponseServicesSpeedEnum;
  /**
   * Buyer pays: calculated at checkout (shared policies/calculated-shipping.ts).
   * The Shippo servicelevel token this service buys: its price is that live
   * label rate for the parcel, plus `handlingFeeCents` once per shipment.
   * Never stored on a policy; domesticServices derives it from `domestic.calculated`.
   */
  carrierService?: string | null;
  handlingFeeCents?: number | null;
}

export enum CreateGeoLocationCheckResponseServicesCostTypeEnum {
  Free = 'free',
  Flat = 'flat',
  Calculated = 'calculated'
}/**
*/
export enum CreateGeoLocationCheckResponseServicesSpeedEnum {
  Standard = 'standard',
  Expedited = 'expedited',
  Overnight = 'overnight'
}

export function CreateGeoLocationCheckResponseServicesFromJSON(json: any): CreateGeoLocationCheckResponseServices {
  return CreateGeoLocationCheckResponseServicesFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckResponseServicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseServices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'costType': json['costType'],
    'flatRateCents': !exists(json, 'flatRateCents') ? undefined : json['flatRateCents'],
    'additionalItemCents': !exists(json, 'additionalItemCents') ? undefined : json['additionalItemCents'],
    'minDays': !exists(json, 'minDays') ? undefined : json['minDays'],
    'maxDays': !exists(json, 'maxDays') ? undefined : json['maxDays'],
    'speed': !exists(json, 'speed') ? undefined : json['speed'],
    'carrierService': !exists(json, 'carrierService') ? undefined : json['carrierService'],
    'handlingFeeCents': !exists(json, 'handlingFeeCents') ? undefined : json['handlingFeeCents'],
  };
}

export function CreateGeoLocationCheckResponseServicesToJSON(value?: CreateGeoLocationCheckResponseServices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'costType': value.costType,
    'flatRateCents': value.flatRateCents,
    'additionalItemCents': value.additionalItemCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'speed': value.speed,
    'carrierService': value.carrierService,
    'handlingFeeCents': value.handlingFeeCents,
  };
}

