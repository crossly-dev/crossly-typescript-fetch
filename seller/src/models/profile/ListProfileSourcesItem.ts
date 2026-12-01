import { ListProfileSourcesItemConnections, ListProfileSourcesItemConnectionsFromJSON, ListProfileSourcesItemConnectionsToJSON } from './ListProfileSourcesItemConnections.ts';
import { ListProfileSourcesItemStores, ListProfileSourcesItemStoresFromJSON, ListProfileSourcesItemStoresToJSON } from './ListProfileSourcesItemStores.ts';
export interface ListProfileSourcesItem {
	ownerUserId: string;
	ownerHandle?: string | null;
	role: ListProfileSourcesItemRoleEnum;
	stores: Array<ListProfileSourcesItemStores>;
	connections: Array<ListProfileSourcesItemConnections>;
}
export enum ListProfileSourcesItemRoleEnum {
	Team = 'team',
	Self = 'self'
}
export function ListProfileSourcesItemFromJSON(json: any): ListProfileSourcesItem {
	return ListProfileSourcesItemFromJSONTyped(json, false);
}
export function ListProfileSourcesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesItem {
	if (json == null) return json;
	return {
		'ownerUserId': json['ownerUserId'],
		'ownerHandle': json['ownerHandle'] ?? undefined,
		'role': json['role'],
		'stores': ((json['stores'] as Array<any>).map(ListProfileSourcesItemStoresFromJSON)),
		'connections': ((json['connections'] as Array<any>).map(ListProfileSourcesItemConnectionsFromJSON)),
	};
}
export function ListProfileSourcesItemToJSON(value?: ListProfileSourcesItem | null): any {
	if (value == null) return value;
	return {
		'ownerUserId': value.ownerUserId,
		'ownerHandle': value.ownerHandle,
		'role': value.role,
		'stores': ((value.stores as Array<any>).map(ListProfileSourcesItemStoresToJSON)),
		'connections': ((value.connections as Array<any>).map(ListProfileSourcesItemConnectionsToJSON)),
	};
}
