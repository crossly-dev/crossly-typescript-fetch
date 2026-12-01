import { CreateVaultMarketOptionOrderCancelResponse, CreateVaultMarketOptionOrderCancelResponseFromJSON, CreateVaultMarketOptionOrderCancelResponseToJSON } from './CreateVaultMarketOptionOrderCancelResponse.ts';
export interface CreateVaultMarketOptionOrderResponse {
	order: CreateVaultMarketOptionOrderCancelResponse;
	fills: any | null;
	duplicate: boolean;
	routedTo?: string;
}
export function CreateVaultMarketOptionOrderResponseFromJSON(json: any): CreateVaultMarketOptionOrderResponse {
	return CreateVaultMarketOptionOrderResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionOrderResponse {
	if (json == null) return json;
	return {
		'order': CreateVaultMarketOptionOrderCancelResponseFromJSON(json['order']),
		'fills': json['fills'],
		'duplicate': json['duplicate'],
		'routedTo': json['routedTo'] ?? undefined,
	};
}
export function CreateVaultMarketOptionOrderResponseToJSON(value?: CreateVaultMarketOptionOrderResponse | null): any {
	if (value == null) return value;
	return {
		'order': CreateVaultMarketOptionOrderCancelResponseToJSON(value.order),
		'fills': value.fills,
		'duplicate': value.duplicate,
		'routedTo': value.routedTo,
	};
}
