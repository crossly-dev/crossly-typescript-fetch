export interface ListBuyerSizeMemorySizesItem {
	domain: ListBuyerSizeMemorySizesItemDomainEnum;
	department?: ListBuyerSizeMemorySizesItemDepartmentEnum;
	size: string;
	basis: number;
}
export enum ListBuyerSizeMemorySizesItemDomainEnum {
	Outerwear = 'outerwear',
	Shoes = 'shoes',
	Dresses = 'dresses',
	Bottoms = 'bottoms',
	Tops = 'tops'
}/**
*/
export enum ListBuyerSizeMemorySizesItemDepartmentEnum {
	Unisex = 'unisex',
	Men = 'men',
	Women = 'women',
	Kids = 'kids'
}
export function ListBuyerSizeMemorySizesItemFromJSON(json: any): ListBuyerSizeMemorySizesItem {
	return ListBuyerSizeMemorySizesItemFromJSONTyped(json, false);
}
export function ListBuyerSizeMemorySizesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemorySizesItem {
	if (json == null) return json;
	return {
		'domain': json['domain'],
		'department': json['department'] ?? undefined,
		'size': json['size'],
		'basis': json['basis'],
	};
}
export function ListBuyerSizeMemorySizesItemToJSON(value?: ListBuyerSizeMemorySizesItem | null): any {
	if (value == null) return value;
	return {
		'domain': value.domain,
		'department': value.department,
		'size': value.size,
		'basis': value.basis,
	};
}
