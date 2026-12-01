export interface GetInventoryStockCountVarianceResponseDataRows {
	variance: number;
	kind: GetInventoryStockCountVarianceResponseDataRowsKindEnum;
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
export enum GetInventoryStockCountVarianceResponseDataRowsKindEnum {
	Match = 'match',
	Unexpected = 'unexpected',
	Over = 'over',
	Missing = 'missing',
	Short = 'short',
	Uncounted = 'uncounted'
}
export function GetInventoryStockCountVarianceResponseDataRowsFromJSON(json: any): GetInventoryStockCountVarianceResponseDataRows {
	return GetInventoryStockCountVarianceResponseDataRowsFromJSONTyped(json, false);
}
export function GetInventoryStockCountVarianceResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountVarianceResponseDataRows {
	if (json == null) return json;
	return {
		'variance': json['variance'],
		'kind': json['kind'],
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
export function GetInventoryStockCountVarianceResponseDataRowsToJSON(value?: GetInventoryStockCountVarianceResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'variance': value.variance,
		'kind': value.kind,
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
