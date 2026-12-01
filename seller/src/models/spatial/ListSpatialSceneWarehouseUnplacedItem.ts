export interface ListSpatialSceneWarehouseUnplacedItem {
	id: string;
	title: string;
	qty: number;
	sku?: string | null;
}
export function ListSpatialSceneWarehouseUnplacedItemFromJSON(json: any): ListSpatialSceneWarehouseUnplacedItem {
	return ListSpatialSceneWarehouseUnplacedItemFromJSONTyped(json, false);
}
export function ListSpatialSceneWarehouseUnplacedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSceneWarehouseUnplacedItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'qty': json['qty'],
		'sku': json['sku'] ?? undefined,
	};
}
export function ListSpatialSceneWarehouseUnplacedItemToJSON(value?: ListSpatialSceneWarehouseUnplacedItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'qty': value.qty,
		'sku': value.sku,
	};
}
