import { ListWorldVenuesItemTaken, ListWorldVenuesItemTakenFromJSON, ListWorldVenuesItemTakenToJSON } from './ListWorldVenuesItemTaken.ts';
export interface ListWorldVenuesItem {
	taken: Array<ListWorldVenuesItemTaken>;
	id: string;
	slug: string;
	name: string;
	building: string;
	size: ListWorldVenuesItemSizeEnum;
	widthM: number;
	depthM: number;
	maxBooths: number;
	dayCents: number;
}
export enum ListWorldVenuesItemSizeEnum {
	HallS = 'hall_s',
	HallM = 'hall_m',
	HallL = 'hall_l',
	FullFloor = 'full_floor'
}
export function ListWorldVenuesItemFromJSON(json: any): ListWorldVenuesItem {
	return ListWorldVenuesItemFromJSONTyped(json, false);
}
export function ListWorldVenuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldVenuesItem {
	if (json == null) return json;
	return {
		'taken': ((json['taken'] as Array<any>).map(ListWorldVenuesItemTakenFromJSON)),
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'building': json['building'],
		'size': json['size'],
		'widthM': json['widthM'],
		'depthM': json['depthM'],
		'maxBooths': json['maxBooths'],
		'dayCents': json['dayCents'],
	};
}
export function ListWorldVenuesItemToJSON(value?: ListWorldVenuesItem | null): any {
	if (value == null) return value;
	return {
		'taken': ((value.taken as Array<any>).map(ListWorldVenuesItemTakenToJSON)),
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'building': value.building,
		'size': value.size,
		'widthM': value.widthM,
		'depthM': value.depthM,
		'maxBooths': value.maxBooths,
		'dayCents': value.dayCents,
	};
}
