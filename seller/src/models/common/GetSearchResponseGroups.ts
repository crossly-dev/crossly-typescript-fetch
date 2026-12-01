export interface GetSearchResponseGroups {
	type: GetSearchResponseGroupsTypeEnum;
	/** Total matches (capped at 1000), not just the rows returned. */
	total: number;
	hits: Array<{ [key: string]: any; }>;
	/** The full list page filtered to this query (`/orders?q=…`). */
	seeAllHref: string;
}
export enum GetSearchResponseGroupsTypeEnum {
	Sales = 'sales',
	Listings = 'listings',
	Inventory = 'inventory',
	Orders = 'orders',
	Offers = 'offers',
	Conversations = 'conversations',
	Returns = 'returns',
	Customers = 'customers',
	Shipments = 'shipments'
}
export function GetSearchResponseGroupsFromJSON(json: any): GetSearchResponseGroups {
	return GetSearchResponseGroupsFromJSONTyped(json, false);
}
export function GetSearchResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSearchResponseGroups {
	if (json == null) return json;
	return {
		'type': json['type'],
		'total': json['total'],
		'hits': json['hits'],
		'seeAllHref': json['seeAllHref'],
	};
}
export function GetSearchResponseGroupsToJSON(value?: GetSearchResponseGroups | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'total': value.total,
		'hits': value.hits,
		'seeAllHref': value.seeAllHref,
	};
}
