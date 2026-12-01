import { exists } from '../../runtime.ts';
import { CreateSandboxSimulateOrderAddressRequestAddress, CreateSandboxSimulateOrderAddressRequestAddressFromJSON, CreateSandboxSimulateOrderAddressRequestAddressToJSON } from './CreateSandboxSimulateOrderAddressRequestAddress.ts';
export interface CreateSandboxSimulateOrderRequestBuyer {
	username?: string;
	email?: string;
	address?: CreateSandboxSimulateOrderAddressRequestAddress;
}
export function CreateSandboxSimulateOrderRequestBuyerFromJSON(json: any): CreateSandboxSimulateOrderRequestBuyer {
	return CreateSandboxSimulateOrderRequestBuyerFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderRequestBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderRequestBuyer {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'email': json['email'] ?? undefined,
		'address': !exists(json, 'address') ? undefined : CreateSandboxSimulateOrderAddressRequestAddressFromJSON(json['address']),
	};
}
export function CreateSandboxSimulateOrderRequestBuyerToJSON(value?: CreateSandboxSimulateOrderRequestBuyer | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'email': value.email,
		'address': CreateSandboxSimulateOrderAddressRequestAddressToJSON(value.address),
	};
}
