import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderShippingProtectionResponseCustoms,
  GetOrderShippingProtectionResponseCustomsFromJSON,
  GetOrderShippingProtectionResponseCustomsFromJSONTyped,
  GetOrderShippingProtectionResponseCustomsToJSON,
} from './GetOrderShippingProtectionResponseCustoms.ts';
import {
  GetOrderShippingProtectionResponseDefaults,
  GetOrderShippingProtectionResponseDefaultsFromJSON,
  GetOrderShippingProtectionResponseDefaultsFromJSONTyped,
  GetOrderShippingProtectionResponseDefaultsToJSON,
} from './GetOrderShippingProtectionResponseDefaults.ts';

export interface GetOrderShippingProtectionResponse {
  orderTotalCents: number;
  defaults: GetOrderShippingProtectionResponseDefaults;
  /**
   * Those rules applied to this order: the Ship flow's starting values.
   */
  insuranceAmountCents?: number | null;
  signature: GetOrderShippingProtectionResponseSignatureEnum;
  fromCountry: string;
  toCountry: string;
  international: boolean;
  customs?: GetOrderShippingProtectionResponseCustoms | null;
}

export enum GetOrderShippingProtectionResponseSignatureEnum {
  None = 'none',
  Standard = 'standard',
  Adult = 'adult'
}

export function GetOrderShippingProtectionResponseFromJSON(json: any): GetOrderShippingProtectionResponse {
  return GetOrderShippingProtectionResponseFromJSONTyped(json, false);
}

export function GetOrderShippingProtectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShippingProtectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderTotalCents': json['orderTotalCents'],
    'defaults': GetOrderShippingProtectionResponseDefaultsFromJSON(json['defaults']),
    'insuranceAmountCents': !exists(json, 'insuranceAmountCents') ? undefined : json['insuranceAmountCents'],
    'signature': json['signature'],
    'fromCountry': json['fromCountry'],
    'toCountry': json['toCountry'],
    'international': json['international'],
    'customs': !exists(json, 'customs') ? undefined : GetOrderShippingProtectionResponseCustomsFromJSON(json['customs']),
  };
}

export function GetOrderShippingProtectionResponseToJSON(value?: GetOrderShippingProtectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderTotalCents': value.orderTotalCents,
    'defaults': GetOrderShippingProtectionResponseDefaultsToJSON(value.defaults),
    'insuranceAmountCents': value.insuranceAmountCents,
    'signature': value.signature,
    'fromCountry': value.fromCountry,
    'toCountry': value.toCountry,
    'international': value.international,
    'customs': GetOrderShippingProtectionResponseCustomsToJSON(value.customs),
  };
}

