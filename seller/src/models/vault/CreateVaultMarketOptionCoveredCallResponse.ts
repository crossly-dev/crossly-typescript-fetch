import { CreateVaultMarketOptionOrderCancelResponse, CreateVaultMarketOptionOrderCancelResponseFromJSON, CreateVaultMarketOptionOrderCancelResponseToJSON } from './CreateVaultMarketOptionOrderCancelResponse.ts';
export interface CreateVaultMarketOptionCoveredCallResponse {
	order: CreateVaultMarketOptionOrderCancelResponse;
	fills: any | null;
	duplicate: boolean;
	routedTo?: string;
}
export function CreateVaultMarketOptionCoveredCallResponseFromJSON(json: any): CreateVaultMarketOptionCoveredCallResponse {
	return CreateVaultMarketOptionCoveredCallResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionCoveredCallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallResponse {
	if (json == null) return json;
	return {
		'order': CreateVaultMarketOptionOrderCancelResponseFromJSON(json['order']),
		'fills': json['fills'],
		'duplicate': json['duplicate'],
		'routedTo': json['routedTo'] ?? undefined,
	};
}
export function CreateVaultMarketOptionCoveredCallResponseToJSON(value?: CreateVaultMarketOptionCoveredCallResponse | null): any {
	if (value == null) return value;
	return {
		'order': CreateVaultMarketOptionOrderCancelResponseToJSON(value.order),
		'fills': value.fills,
		'duplicate': value.duplicate,
		'routedTo': value.routedTo,
	};
}
