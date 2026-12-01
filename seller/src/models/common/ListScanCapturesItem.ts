import { exists, mapValues } from '../../runtime.ts';
export interface ListScanCapturesItem {
  id: string;
  status: string;
  archetype: string;
  mode: string;
  inventoryItemId?: string | null;
  marketSkuId?: string | null;
  variantId?: string | null;
  qualityScore?: number | null;
  rejectReason?: string | null;
  generationSkipped?: string | null;
  createdAt: Date;
  completedAt?: Date | null;
}

export function ListScanCapturesItemFromJSON(json: any): ListScanCapturesItem {
  return ListScanCapturesItemFromJSONTyped(json, false);
}

export function ListScanCapturesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListScanCapturesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'archetype': json['archetype'],
    'mode': json['mode'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'marketSkuId': !exists(json, 'marketSkuId') ? undefined : json['marketSkuId'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'qualityScore': !exists(json, 'qualityScore') ? undefined : json['qualityScore'],
    'rejectReason': !exists(json, 'rejectReason') ? undefined : json['rejectReason'],
    'generationSkipped': !exists(json, 'generationSkipped') ? undefined : json['generationSkipped'],
    'createdAt': (new Date(json['createdAt'])),
    'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
  };
}

export function ListScanCapturesItemToJSON(value?: ListScanCapturesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'archetype': value.archetype,
    'mode': value.mode,
    'inventoryItemId': value.inventoryItemId,
    'marketSkuId': value.marketSkuId,
    'variantId': value.variantId,
    'qualityScore': value.qualityScore,
    'rejectReason': value.rejectReason,
    'generationSkipped': value.generationSkipped,
    'createdAt': (value.createdAt.toISOString()),
    'completedAt': value.completedAt === undefined ? undefined : (value.completedAt === null ? null : value.completedAt.toISOString()),
  };
}

