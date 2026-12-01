export interface ListProfileSourcesItemConnections {
	id: string;
	platform: string;
	username?: string | null;
	active: boolean;
}
export function ListProfileSourcesItemConnectionsFromJSON(json: any): ListProfileSourcesItemConnections {
	return ListProfileSourcesItemConnectionsFromJSONTyped(json, false);
}
export function ListProfileSourcesItemConnectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileSourcesItemConnections {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'username': json['username'] ?? undefined,
		'active': json['active'],
	};
}
export function ListProfileSourcesItemConnectionsToJSON(value?: ListProfileSourcesItemConnections | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'username': value.username,
		'active': value.active,
	};
}
