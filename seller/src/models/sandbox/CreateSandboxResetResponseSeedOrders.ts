export interface CreateSandboxResetResponseSeedOrders {
	key: string;
	platform: string;
	platformOrderId: string;
	orderId?: string | null;
}
export function CreateSandboxResetResponseSeedOrdersFromJSON(json: any): CreateSandboxResetResponseSeedOrders {
	return CreateSandboxResetResponseSeedOrdersFromJSONTyped(json, false);
}
export function CreateSandboxResetResponseSeedOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxResetResponseSeedOrders {
	if (json == null) return json;
	return {
		'key': json['key'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'],
		'orderId': json['orderId'] ?? undefined,
	};
}
export function CreateSandboxResetResponseSeedOrdersToJSON(value?: CreateSandboxResetResponseSeedOrders | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'orderId': value.orderId,
	};
}
