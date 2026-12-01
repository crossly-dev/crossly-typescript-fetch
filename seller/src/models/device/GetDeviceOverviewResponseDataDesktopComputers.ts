export interface GetDeviceOverviewResponseDataDesktopComputers {
	id: string;
	name: string;
	os?: string | null;
	capabilities: Array<string>;
	printers: Array<string>;
	defaultPrinter?: string | null;
	lastSeenAt?: string | null;
	online: boolean;
}
export function GetDeviceOverviewResponseDataDesktopComputersFromJSON(json: any): GetDeviceOverviewResponseDataDesktopComputers {
	return GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataDesktopComputersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataDesktopComputers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'os': json['os'] ?? undefined,
		'capabilities': json['capabilities'],
		'printers': json['printers'],
		'defaultPrinter': json['defaultPrinter'] ?? undefined,
		'lastSeenAt': json['lastSeenAt'] ?? undefined,
		'online': json['online'],
	};
}
export function GetDeviceOverviewResponseDataDesktopComputersToJSON(value?: GetDeviceOverviewResponseDataDesktopComputers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'os': value.os,
		'capabilities': value.capabilities,
		'printers': value.printers,
		'defaultPrinter': value.defaultPrinter,
		'lastSeenAt': value.lastSeenAt,
		'online': value.online,
	};
}
