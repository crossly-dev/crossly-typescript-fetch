import { exists } from '../../runtime.ts';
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'archetype': json['archetype'],
		'mode': json['mode'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'marketSkuId': json['marketSkuId'] ?? undefined,
		'variantId': json['variantId'] ?? undefined,
		'qualityScore': json['qualityScore'] ?? undefined,
		'rejectReason': json['rejectReason'] ?? undefined,
		'generationSkipped': json['generationSkipped'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'completedAt': !exists(json, 'completedAt') ? undefined : (json['completedAt'] === null ? null : new Date(json['completedAt'])),
	};
}
export function ListScanCapturesItemToJSON(value?: ListScanCapturesItem | null): any {
	if (value == null) return value;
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
