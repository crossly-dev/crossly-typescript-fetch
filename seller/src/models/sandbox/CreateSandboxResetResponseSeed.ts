import { CreateSandboxResetResponseSeedItems, CreateSandboxResetResponseSeedItemsFromJSON, CreateSandboxResetResponseSeedItemsToJSON } from './CreateSandboxResetResponseSeedItems.ts';
import { CreateSandboxResetResponseSeedOrders, CreateSandboxResetResponseSeedOrdersFromJSON, CreateSandboxResetResponseSeedOrdersToJSON } from './CreateSandboxResetResponseSeedOrders.ts';
export interface CreateSandboxResetResponseSeed {
	items: Array<CreateSandboxResetResponseSeedItems>;
	variationGroupListingId?: string | null;
	orders: Array<CreateSandboxResetResponseSeedOrders>;
}
export function CreateSandboxResetResponseSeedFromJSON(json: any): CreateSandboxResetResponseSeed {
	return CreateSandboxResetResponseSeedFromJSONTyped(json, false);
}
export function CreateSandboxResetResponseSeedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeed {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateSandboxResetResponseSeedItemsFromJSON)),
		'variationGroupListingId': json['variationGroupListingId'] ?? undefined,
		'orders': ((json['orders'] as Array<any>).map(CreateSandboxResetResponseSeedOrdersFromJSON)),
	};
}
export function CreateSandboxResetResponseSeedToJSON(value?: CreateSandboxResetResponseSeed | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateSandboxResetResponseSeedItemsToJSON)),
		'variationGroupListingId': value.variationGroupListingId,
		'orders': ((value.orders as Array<any>).map(CreateSandboxResetResponseSeedOrdersToJSON)),
	};
}
