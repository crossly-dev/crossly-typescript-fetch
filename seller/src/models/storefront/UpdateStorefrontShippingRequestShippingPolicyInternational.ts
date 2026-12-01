import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem,
  UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem.ts';

export interface UpdateStorefrontShippingRequestShippingPolicyInternational {
  costType: UpdateStorefrontShippingRequestShippingPolicyInternationalCostTypeEnum;
  flatRateCents?: number;
  additionalItemCents?: number;
  carriers?: Array<UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem>;
  excludedRegions?: Array<string>;
  enabled?: boolean;
  shipsTo?: any | null;
  excludes?: Array<string>;
  services?: Array<{ [key: string]: any; }>;
  importChargesNote?: boolean;
}

export enum UpdateStorefrontShippingRequestShippingPolicyInternationalCostTypeEnum {
  Free = 'free',
  Flat = 'flat',
  NotOffered = 'not_offered',
  Calculated = 'calculated'
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyInternational {
  return UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyInternational {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costType': json['costType'],
    'flatRateCents': !exists(json, 'flatRateCents') ? undefined : json['flatRateCents'],
    'additionalItemCents': !exists(json, 'additionalItemCents') ? undefined : json['additionalItemCents'],
    'carriers': !exists(json, 'carriers') ? undefined : ((json['carriers'] as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemFromJSON)),
    'excludedRegions': !exists(json, 'excludedRegions') ? undefined : json['excludedRegions'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'shipsTo': !exists(json, 'shipsTo') ? undefined : json['shipsTo'],
    'excludes': !exists(json, 'excludes') ? undefined : json['excludes'],
    'services': !exists(json, 'services') ? undefined : json['services'],
    'importChargesNote': !exists(json, 'importChargesNote') ? undefined : json['importChargesNote'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyInternationalToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyInternational | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'costType': value.costType,
    'flatRateCents': value.flatRateCents,
    'additionalItemCents': value.additionalItemCents,
    'carriers': value.carriers === undefined ? undefined : ((value.carriers as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItemToJSON)),
    'excludedRegions': value.excludedRegions,
    'enabled': value.enabled,
    'shipsTo': value.shipsTo,
    'excludes': value.excludes,
    'services': value.services,
    'importChargesNote': value.importChargesNote,
  };
}

