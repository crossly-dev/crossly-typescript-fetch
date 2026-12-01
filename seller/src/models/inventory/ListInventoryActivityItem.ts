import { exists, mapValues } from '../../runtime.ts';
export interface ListInventoryActivityItem {
  id: string;
  createdAt: Date;
  userId: string;
  platform?: string | null;
  actorUserId?: string | null;
  inventoryItemId?: string | null;
  orderId?: string | null;
  costCents?: number | null;
  note?: string | null;
  reason?: string | null;
  type: string;
  delta?: number | null;
  quantityBefore?: number | null;
  quantityAfter?: number | null;
  saleId?: string | null;
}

export function ListInventoryActivityItemFromJSON(json: any): ListInventoryActivityItem {
  return ListInventoryActivityItemFromJSONTyped(json, false);
}

export function ListInventoryActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryActivityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'actorUserId': !exists(json, 'actorUserId') ? undefined : json['actorUserId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'costCents': !exists(json, 'costCents') ? undefined : json['costCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'type': json['type'],
    'delta': !exists(json, 'delta') ? undefined : json['delta'],
    'quantityBefore': !exists(json, 'quantityBefore') ? undefined : json['quantityBefore'],
    'quantityAfter': !exists(json, 'quantityAfter') ? undefined : json['quantityAfter'],
    'saleId': !exists(json, 'saleId') ? undefined : json['saleId'],
  };
}

export function ListInventoryActivityItemToJSON(value?: ListInventoryActivityItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'actorUserId': value.actorUserId,
    'inventoryItemId': value.inventoryItemId,
    'orderId': value.orderId,
    'costCents': value.costCents,
    'note': value.note,
    'reason': value.reason,
    'type': value.type,
    'delta': value.delta,
    'quantityBefore': value.quantityBefore,
    'quantityAfter': value.quantityAfter,
    'saleId': value.saleId,
  };
}

