export interface ListWorldGamePackageReceiptsItem {
	id: string;
	itemId: string;
	kind: ListWorldGamePackageReceiptsItemKindEnum;
	name: string;
	paidCents?: number | null;
	edition?: number | null;
	acquiredAt: string;
}
export enum ListWorldGamePackageReceiptsItemKindEnum {
	Item = 'item',
	Pass = 'pass'
}
export function ListWorldGamePackageReceiptsItemFromJSON(json: any): ListWorldGamePackageReceiptsItem {
	return ListWorldGamePackageReceiptsItemFromJSONTyped(json, false);
}
export function ListWorldGamePackageReceiptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamePackageReceiptsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'itemId': json['itemId'],
		'kind': json['kind'],
		'name': json['name'],
		'paidCents': json['paidCents'] ?? undefined,
		'edition': json['edition'] ?? undefined,
		'acquiredAt': json['acquiredAt'],
	};
}
export function ListWorldGamePackageReceiptsItemToJSON(value?: ListWorldGamePackageReceiptsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'itemId': value.itemId,
		'kind': value.kind,
		'name': value.name,
		'paidCents': value.paidCents,
		'edition': value.edition,
		'acquiredAt': value.acquiredAt,
	};
}
