import { exists } from '../../runtime.ts';
import { UpdateStorefrontShippingRequestShipFrom, UpdateStorefrontShippingRequestShipFromFromJSON, UpdateStorefrontShippingRequestShipFromToJSON } from './UpdateStorefrontShippingRequestShipFrom.ts';
import { UpdateStorefrontShippingRequestShippingPolicy, UpdateStorefrontShippingRequestShippingPolicyFromJSON, UpdateStorefrontShippingRequestShippingPolicyToJSON } from './UpdateStorefrontShippingRequestShippingPolicy.ts';
export interface UpdateStorefrontShippingRequest {
	shippingPolicy?: UpdateStorefrontShippingRequestShippingPolicy | null;
	shipFrom?: UpdateStorefrontShippingRequestShipFrom;
}
export function UpdateStorefrontShippingRequestFromJSON(json: any): UpdateStorefrontShippingRequest {
	return UpdateStorefrontShippingRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontShippingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequest {
	if (json == null) return json;
	return {
		'shippingPolicy': !exists(json, 'shippingPolicy') ? undefined : UpdateStorefrontShippingRequestShippingPolicyFromJSON(json['shippingPolicy']),
		'shipFrom': !exists(json, 'shipFrom') ? undefined : UpdateStorefrontShippingRequestShipFromFromJSON(json['shipFrom']),
	};
}
export function UpdateStorefrontShippingRequestToJSON(value?: UpdateStorefrontShippingRequest | null): any {
	if (value == null) return value;
	return {
		'shippingPolicy': UpdateStorefrontShippingRequestShippingPolicyToJSON(value.shippingPolicy),
		'shipFrom': UpdateStorefrontShippingRequestShipFromToJSON(value.shipFrom),
	};
}
