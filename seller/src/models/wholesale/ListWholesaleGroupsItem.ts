import { ListWholesaleGroupsItemMembers, ListWholesaleGroupsItemMembersFromJSON, ListWholesaleGroupsItemMembersToJSON } from './ListWholesaleGroupsItemMembers.ts';
export interface ListWholesaleGroupsItem {
	members: Array<ListWholesaleGroupsItemMembers>;
	id: string;
	name: string;
	active: boolean;
	createdAt: Date;
	storefrontId?: string | null;
	sellerUserId: string;
	discountPercentBps: number;
}
export function ListWholesaleGroupsItemFromJSON(json: any): ListWholesaleGroupsItem {
	return ListWholesaleGroupsItemFromJSONTyped(json, false);
}
export function ListWholesaleGroupsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleGroupsItem {
	if (json == null) return json;
	return {
		'members': ((json['members'] as Array<any>).map(ListWholesaleGroupsItemMembersFromJSON)),
		'id': json['id'],
		'name': json['name'],
		'active': json['active'],
		'createdAt': (new Date(json['createdAt'])),
		'storefrontId': json['storefrontId'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'discountPercentBps': json['discountPercentBps'],
	};
}
export function ListWholesaleGroupsItemToJSON(value?: ListWholesaleGroupsItem | null): any {
	if (value == null) return value;
	return {
		'members': ((value.members as Array<any>).map(ListWholesaleGroupsItemMembersToJSON)),
		'id': value.id,
		'name': value.name,
		'active': value.active,
		'createdAt': (value.createdAt.toISOString()),
		'storefrontId': value.storefrontId,
		'sellerUserId': value.sellerUserId,
		'discountPercentBps': value.discountPercentBps,
	};
}
