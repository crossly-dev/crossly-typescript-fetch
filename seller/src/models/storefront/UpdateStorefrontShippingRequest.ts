import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontShippingRequestShipFrom,
  UpdateStorefrontShippingRequestShipFromFromJSON,
  UpdateStorefrontShippingRequestShipFromFromJSONTyped,
  UpdateStorefrontShippingRequestShipFromToJSON,
} from './UpdateStorefrontShippingRequestShipFrom.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicy,
  UpdateStorefrontShippingRequestShippingPolicyFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicy.ts';

export interface UpdateStorefrontShippingRequest {
  shippingPolicy?: UpdateStorefrontShippingRequestShippingPolicy | null;
  shipFrom?: UpdateStorefrontShippingRequestShipFrom;
}

export function UpdateStorefrontShippingRequestFromJSON(json: any): UpdateStorefrontShippingRequest {
  return UpdateStorefrontShippingRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shippingPolicy': !exists(json, 'shippingPolicy') ? undefined : UpdateStorefrontShippingRequestShippingPolicyFromJSON(json['shippingPolicy']),
    'shipFrom': !exists(json, 'shipFrom') ? undefined : UpdateStorefrontShippingRequestShipFromFromJSON(json['shipFrom']),
  };
}

export function UpdateStorefrontShippingRequestToJSON(value?: UpdateStorefrontShippingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shippingPolicy': UpdateStorefrontShippingRequestShippingPolicyToJSON(value.shippingPolicy),
    'shipFrom': UpdateStorefrontShippingRequestShipFromToJSON(value.shipFrom),
  };
}

