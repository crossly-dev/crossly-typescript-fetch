export interface GetCustomerResponseOrders {
	id: string;
	platform: string;
	platformOrderId?: string | null;
	buyerUsername?: string | null;
	status: string;
	salePrice?: string | null;
	createdAt: Date;
}
export function GetCustomerResponseOrdersFromJSON(json: any): GetCustomerResponseOrders {
	return GetCustomerResponseOrdersFromJSONTyped(json, false);
}
export function GetCustomerResponseOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseOrders {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'buyerUsername': json['buyerUsername'] ?? undefined,
		'status': json['status'],
		'salePrice': json['salePrice'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetCustomerResponseOrdersToJSON(value?: GetCustomerResponseOrders | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'buyerUsername': value.buyerUsername,
		'status': value.status,
		'salePrice': value.salePrice,
		'createdAt': (value.createdAt.toISOString()),
	};
}
