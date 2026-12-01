import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem.ts';

export interface UpdateStorefrontShippingRequestShippingPolicyDomestic {
  costType: UpdateStorefrontShippingRequestShippingPolicyDomesticCostTypeEnum;
  carriers: Array<UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem>;
  flatRateCents?: number;
  additionalItemCents?: number;
  services?: Array<{ [key: string]: any; }>;
  calculated?: UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated;
  /**
   * Free shipping once the seller's cart subtotal reaches this (cents); null = off (§0.1).
   */
  freeOverCents?: number | null;
}

export enum UpdateStorefrontShippingRequestShippingPolicyDomesticCostTypeEnum {
  Free = 'free',
  Flat = 'flat',
  Calculated = 'calculated'
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyDomestic {
  return UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyDomestic {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'costType': json['costType'],
    'carriers': ((json['carriers'] as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemFromJSON)),
    'flatRateCents': !exists(json, 'flatRateCents') ? undefined : json['flatRateCents'],
    'additionalItemCents': !exists(json, 'additionalItemCents') ? undefined : json['additionalItemCents'],
    'services': !exists(json, 'services') ? undefined : json['services'],
    'calculated': !exists(json, 'calculated') ? undefined : UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSON(json['calculated']),
    'freeOverCents': !exists(json, 'freeOverCents') ? undefined : json['freeOverCents'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyDomestic | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'costType': value.costType,
    'carriers': ((value.carriers as Array<any>).map(UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItemToJSON)),
    'flatRateCents': value.flatRateCents,
    'additionalItemCents': value.additionalItemCents,
    'services': value.services,
    'calculated': UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedToJSON(value.calculated),
    'freeOverCents': value.freeOverCents,
  };
}

