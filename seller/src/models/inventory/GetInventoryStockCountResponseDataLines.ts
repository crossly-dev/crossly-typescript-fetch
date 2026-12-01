import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryStockCountResponseDataLines {
  id: string;
  inventoryItemId: string;
  /**
   * Set on a unit line: one identified copy.
   */
  unitId?: string | null;
  /**
   * The unit's serial (first identifier), for a unit line.
   */
  unitLabel?: string | null;
  title?: string | null;
  sku?: string | null;
  image?: string | null;
  storageBin?: string | null;
  expectedQty: number;
  countedQty: number;
  scanCount: number;
  /**
   * Null until the line was scanned or typed: an untouched line.
   */
  countedAt?: string | null;
  /**
   * Scanned here, but the scope does not cover it: reported, never applied.
   */
  unexpected: boolean;
  note?: string | null;
}

export function GetInventoryStockCountResponseDataLinesFromJSON(json: any): GetInventoryStockCountResponseDataLines {
  return GetInventoryStockCountResponseDataLinesFromJSONTyped(json, false);
}

export function GetInventoryStockCountResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'inventoryItemId': json['inventoryItemId'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'unitLabel': !exists(json, 'unitLabel') ? undefined : json['unitLabel'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'storageBin': !exists(json, 'storageBin') ? undefined : json['storageBin'],
    'expectedQty': json['expectedQty'],
    'countedQty': json['countedQty'],
    'scanCount': json['scanCount'],
    'countedAt': !exists(json, 'countedAt') ? undefined : json['countedAt'],
    'unexpected': json['unexpected'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function GetInventoryStockCountResponseDataLinesToJSON(value?: GetInventoryStockCountResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

