export interface CreateSandboxSimulateOrderResponse {
	platform: string;
	platformOrderId: string;
	orderIds: Array<string>;
	addressPending: boolean;
}
export function CreateSandboxSimulateOrderResponseFromJSON(json: any): CreateSandboxSimulateOrderResponse {
	return CreateSandboxSimulateOrderResponseFromJSONTyped(json, false);
}
export function CreateSandboxSimulateOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateOrderResponse {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'],
		'orderIds': json['orderIds'],
		'addressPending': json['addressPending'],
	};
}
export function CreateSandboxSimulateOrderResponseToJSON(value?: CreateSandboxSimulateOrderResponse | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'orderIds': value.orderIds,
		'addressPending': value.addressPending,
	};
}
