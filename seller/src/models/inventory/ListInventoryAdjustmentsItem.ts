import { exists, mapValues } from '../../runtime.ts';
export interface ListInventoryAdjustmentsItem {
  id: string;
  inventoryItemId?: string | null;
  itemTitle?: string | null;
  sku?: string | null;
  image?: string | null;
  /**
   * The event type (quantity_adjusted, sale, pos_adjustment…).
   */
  type: string;
  reason?: ListInventoryAdjustmentsItemReasonEnum;
  note?: string | null;
  delta?: number | null;
  quantityBefore?: number | null;
  quantityAfter?: number | null;
  platform?: string | null;
  actorUserId?: string | null;
  /**
   * A write-off's cost in cents (lost / written_off), the amount Books posts.
   */
  writeOffCents?: number | null;
  unitIds: Array<string>;
  createdAt: string;
}

export enum ListInventoryAdjustmentsItemReasonEnum {
  Sold = 'sold',
  Lost = 'lost',
  Received = 'received',
  Released = 'released',
  Found = 'found',
  Reserved = 'reserved',
  Returned = 'returned',
  Recount = 'recount',
  Damaged = 'damaged',
  WrittenOff = 'written_off',
  Transfer = 'transfer',
  Correction = 'correction'
}

export function ListInventoryAdjustmentsItemFromJSON(json: any): ListInventoryAdjustmentsItem {
  return ListInventoryAdjustmentsItemFromJSONTyped(json, false);
}

export function ListInventoryAdjustmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryAdjustmentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'image': !exists(json, 'image') ? undefined : json['image'],
    'type': json['type'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'delta': !exists(json, 'delta') ? undefined : json['delta'],
    'quantityBefore': !exists(json, 'quantityBefore') ? undefined : json['quantityBefore'],
    'quantityAfter': !exists(json, 'quantityAfter') ? undefined : json['quantityAfter'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'writeOffCents': !exists(json, 'writeOffCents') ? undefined : json['writeOffCents'],
    'unitIds': json['unitIds'],
    'createdAt': json['createdAt'],
  };
}

export function ListInventoryAdjustmentsItemToJSON(value?: ListInventoryAdjustmentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'inventoryItemId': value.inventoryItemId,
    'itemTitle': value.itemTitle,
    'sku': value.sku,
    'image': value.image,
    'type': value.type,
    'reason': value.reason,
    'note': value.note,
    'delta': value.delta,
    'quantityBefore': value.quantityBefore,
    'quantityAfter': value.quantityAfter,
    'platform': value.platform,
    'actorUserId': value.actorUserId,
    'writeOffCents': value.writeOffCents,
    'unitIds': value.unitIds,
    'createdAt': value.createdAt,
  };
}

