export interface GetCustomerResolveResponseLastOrder {
	id: string;
	platform: string;
	title?: string | null;
	salePrice?: string | null;
	status: string;
	createdAt: string;
}
export function GetCustomerResolveResponseLastOrderFromJSON(json: any): GetCustomerResolveResponseLastOrder {
	return GetCustomerResolveResponseLastOrderFromJSONTyped(json, false);
}
export function GetCustomerResolveResponseLastOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseLastOrder {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'title': json['title'] ?? undefined,
		'salePrice': json['salePrice'] ?? undefined,
		'status': json['status'],
		'createdAt': json['createdAt'],
	};
}
export function GetCustomerResolveResponseLastOrderToJSON(value?: GetCustomerResolveResponseLastOrder | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'title': value.title,
		'salePrice': value.salePrice,
		'status': value.status,
		'createdAt': value.createdAt,
	};
}
