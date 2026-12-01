export interface CreateSandboxSimulateOrderDeliveredResponse {
	delivered: boolean;
}
export function CreateSandboxSimulateOrderDeliveredResponseFromJSON(json: any): CreateSandboxSimulateOrderDeliveredResponse {
	return CreateSandboxSimulateOrderDeliveredResponseFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderDeliveredResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderDeliveredResponse {
	if (json == null) return json;
	return {
		'delivered': json['delivered'],
	};
}
export function CreateSandboxSimulateOrderDeliveredResponseToJSON(value?: CreateSandboxSimulateOrderDeliveredResponse | null): any {
	if (value == null) return value;
	return {
		'delivered': value.delivered,
	};
}
