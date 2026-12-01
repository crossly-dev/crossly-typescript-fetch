export interface GetInventoryStockCountResponseDataLines {
	id: string;
	inventoryItemId: string;
	/** Set on a unit line: one identified copy. */
	unitId?: string | null;
	/** The unit's serial (first identifier), for a unit line. */
	unitLabel?: string | null;
	title?: string | null;
	sku?: string | null;
	image?: string | null;
	storageBin?: string | null;
	expectedQty: number;
	countedQty: number;
	scanCount: number;
	/** Null until the line was scanned or typed: an untouched line. */
	countedAt?: string | null;
	/** Scanned here, but the scope does not cover it: reported, never applied. */
	unexpected: boolean;
	note?: string | null;
}
export function GetInventoryStockCountResponseDataLinesFromJSON(json: any): GetInventoryStockCountResponseDataLines {
	return GetInventoryStockCountResponseDataLinesFromJSONTyped(json, false);
}
export function GetInventoryStockCountResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountResponseDataLines {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'],
		'unitId': json['unitId'] ?? undefined,
		'unitLabel': json['unitLabel'] ?? undefined,
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'image': json['image'] ?? undefined,
		'storageBin': json['storageBin'] ?? undefined,
		'expectedQty': json['expectedQty'],
		'countedQty': json['countedQty'],
		'scanCount': json['scanCount'],
		'countedAt': json['countedAt'] ?? undefined,
		'unexpected': json['unexpected'],
		'note': json['note'] ?? undefined,
	};
}
export function GetInventoryStockCountResponseDataLinesToJSON(value?: GetInventoryStockCountResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'unitId': value.unitId,
		'unitLabel': value.unitLabel,
		'title': value.title,
		'sku': value.sku,
		'image': value.image,
		'storageBin': value.storageBin,
		'expectedQty': value.expectedQty,
		'countedQty': value.countedQty,
		'scanCount': value.scanCount,
		'countedAt': value.countedAt,
		'unexpected': value.unexpected,
		'note': value.note,
	};
}
