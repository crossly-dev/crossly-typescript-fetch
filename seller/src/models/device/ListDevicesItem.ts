export interface ListDevicesItem {
	capabilities: Array<string>;
	lastSeenAt?: string | null;
	createdAt: string;
	id: string;
	name: string;
	os?: string | null;
	version?: string | null;
}
export function ListDevicesItemFromJSON(json: any): ListDevicesItem {
	return ListDevicesItemFromJSONTyped(json, false);
}
export function ListDevicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDevicesItem {
	if (json == null) return json;
	return {
		'capabilities': json['capabilities'],
		'lastSeenAt': json['lastSeenAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'id': json['id'],
		'name': json['name'],
		'os': json['os'] ?? undefined,
		'version': json['version'] ?? undefined,
	};
}
export function ListDevicesItemToJSON(value?: ListDevicesItem | null): any {
	if (value == null) return value;
	return {
		'capabilities': value.capabilities,
		'lastSeenAt': value.lastSeenAt,
		'createdAt': value.createdAt,
		'id': value.id,
		'name': value.name,
		'os': value.os,
		'version': value.version,
	};
}
