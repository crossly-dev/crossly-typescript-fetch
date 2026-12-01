import { exists } from '../../runtime.ts';
export interface ListBuyerWholesaleDropsItem {
	id: string;
	name: string;
	description?: string | null;
	coverImageUrl?: string | null;
	status: string;
	audience: string;
	kind: string;
	depositBps?: number | null;
	shipBy?: string | null;
	balanceNetDays?: number | null;
	perCustomerLimit?: number | null;
	dropAt: Date;
	endsAt?: Date | null;
	sellerUserId: string;
	sellerName?: string | null;
	sellerUsername?: string | null;
	listingCount: number;
}
export function ListBuyerWholesaleDropsItemFromJSON(json: any): ListBuyerWholesaleDropsItem {
	return ListBuyerWholesaleDropsItemFromJSONTyped(json, false);
}
export function ListBuyerWholesaleDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesaleDropsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'status': json['status'],
		'audience': json['audience'],
		'kind': json['kind'],
		'depositBps': json['depositBps'] ?? undefined,
		'shipBy': json['shipBy'] ?? undefined,
		'balanceNetDays': json['balanceNetDays'] ?? undefined,
		'perCustomerLimit': json['perCustomerLimit'] ?? undefined,
		'dropAt': (new Date(json['dropAt'])),
		'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
		'sellerUserId': json['sellerUserId'],
		'sellerName': json['sellerName'] ?? undefined,
		'sellerUsername': json['sellerUsername'] ?? undefined,
		'listingCount': json['listingCount'],
	};
}
export function ListBuyerWholesaleDropsItemToJSON(value?: ListBuyerWholesaleDropsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'status': value.status,
		'audience': value.audience,
		'kind': value.kind,
		'depositBps': value.depositBps,
		'shipBy': value.shipBy,
		'balanceNetDays': value.balanceNetDays,
		'perCustomerLimit': value.perCustomerLimit,
		'dropAt': (value.dropAt.toISOString()),
		'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
		'sellerUserId': value.sellerUserId,
		'sellerName': value.sellerName,
		'sellerUsername': value.sellerUsername,
		'listingCount': value.listingCount,
	};
}
