import { CreateSandboxSimulateOrderAddressResponseAddress, CreateSandboxSimulateOrderAddressResponseAddressFromJSON, CreateSandboxSimulateOrderAddressResponseAddressToJSON } from './CreateSandboxSimulateOrderAddressResponseAddress.ts';
export interface CreateSandboxSimulateOrderAddressResponse {
	address: CreateSandboxSimulateOrderAddressResponseAddress;
}
export function CreateSandboxSimulateOrderAddressResponseFromJSON(json: any): CreateSandboxSimulateOrderAddressResponse {
	return CreateSandboxSimulateOrderAddressResponseFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderAddressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderAddressResponse {
	if (json == null) return json;
	return {
		'address': CreateSandboxSimulateOrderAddressResponseAddressFromJSON(json['address']),
	};
}
export function CreateSandboxSimulateOrderAddressResponseToJSON(value?: CreateSandboxSimulateOrderAddressResponse | null): any {
	if (value == null) return value;
	return {
		'address': CreateSandboxSimulateOrderAddressResponseAddressToJSON(value.address),
	};
}
