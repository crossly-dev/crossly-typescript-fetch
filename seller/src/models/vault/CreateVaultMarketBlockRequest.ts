import { CreateVaultMarketBlockRequestOrder, CreateVaultMarketBlockRequestOrderFromJSON, CreateVaultMarketBlockRequestOrderToJSON } from './CreateVaultMarketBlockRequestOrder.ts';
import { CreateVaultMarketBlockRequestPlan, CreateVaultMarketBlockRequestPlanFromJSON, CreateVaultMarketBlockRequestPlanToJSON } from './CreateVaultMarketBlockRequestPlan.ts';
export interface CreateVaultMarketBlockRequest {
	entityId: string;
	order: CreateVaultMarketBlockRequestOrder;
	plan: Array<CreateVaultMarketBlockRequestPlan>;
	note?: string | null;
}
export function CreateVaultMarketBlockRequestFromJSON(json: any): CreateVaultMarketBlockRequest {
	return CreateVaultMarketBlockRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketBlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockRequest {
	if (json == null) return json;
	return {
		'entityId': json['entityId'],
		'order': CreateVaultMarketBlockRequestOrderFromJSON(json['order']),
		'plan': ((json['plan'] as Array<any>).map(CreateVaultMarketBlockRequestPlanFromJSON)),
		'note': json['note'] ?? undefined,
	};
}
export function CreateVaultMarketBlockRequestToJSON(value?: CreateVaultMarketBlockRequest | null): any {
	if (value == null) return value;
	return {
		'entityId': value.entityId,
		'order': CreateVaultMarketBlockRequestOrderToJSON(value.order),
		'plan': ((value.plan as Array<any>).map(CreateVaultMarketBlockRequestPlanToJSON)),
		'note': value.note,
	};
}
