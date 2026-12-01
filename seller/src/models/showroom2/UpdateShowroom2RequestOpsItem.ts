export interface UpdateShowroom2RequestOpsItem {
	fixtureId?: string;
	unit?: number;
	slot?: number;
	itemId?: string;
	op: string;
	replace?: boolean;
	unitId?: string | null;
	filter?: { [key: string]: any; };
	sort?: { [key: string]: any; };
	mode?: UpdateShowroom2RequestOpsItemModeEnum;
	by?: UpdateShowroom2RequestOpsItemByEnum;
	dir?: UpdateShowroom2RequestOpsItemDirEnum;
	fixture?: { [key: string]: any; };
	patch?: { [key: string]: any; };
	room?: { [key: string]: any; };
	settings?: { [key: string]: any; };
}
export enum UpdateShowroom2RequestOpsItemModeEnum {
	Replace = 'replace',
	Append = 'append'
}/**
*/
export enum UpdateShowroom2RequestOpsItemByEnum {
	age = 'age',
	title = 'title',
	price = 'price',
	valueOption = 'value'
}/**
*/
export enum UpdateShowroom2RequestOpsItemDirEnum {
	Asc = 'asc',
	Desc = 'desc'
}
export function UpdateShowroom2RequestOpsItemFromJSON(json: any): UpdateShowroom2RequestOpsItem {
	return UpdateShowroom2RequestOpsItemFromJSONTyped(json, false);
}
export function UpdateShowroom2RequestOpsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2RequestOpsItem {
	if (json == null) return json;
	return {
		'fixtureId': json['fixtureId'] ?? undefined,
		'unit': json['unit'] ?? undefined,
		'slot': json['slot'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
		'op': json['op'],
		'replace': json['replace'] ?? undefined,
		'unitId': json['unitId'] ?? undefined,
		'filter': json['filter'] ?? undefined,
		'sort': json['sort'] ?? undefined,
		'mode': json['mode'] ?? undefined,
		'by': json['by'] ?? undefined,
		'dir': json['dir'] ?? undefined,
		'fixture': json['fixture'] ?? undefined,
		'patch': json['patch'] ?? undefined,
		'room': json['room'] ?? undefined,
		'settings': json['settings'] ?? undefined,
	};
}
export function UpdateShowroom2RequestOpsItemToJSON(value?: UpdateShowroom2RequestOpsItem | null): any {
	if (value == null) return value;
	return {
		'fixtureId': value.fixtureId,
		'unit': value.unit,
		'slot': value.slot,
		'itemId': value.itemId,
		'op': value.op,
		'replace': value.replace,
		'unitId': value.unitId,
		'filter': value.filter,
		'sort': value.sort,
		'mode': value.mode,
		'by': value.by,
		'dir': value.dir,
		'fixture': value.fixture,
		'patch': value.patch,
		'room': value.room,
		'settings': value.settings,
	};
}
