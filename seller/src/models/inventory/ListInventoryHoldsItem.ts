export interface ListInventoryHoldsItem {
	id: string;
	inventoryItemId: string;
	unitId?: string | null;
	qty: number;
	sourceKind: ListInventoryHoldsItemSourceKindEnum;
	sourceId?: string | null;
	/** The seller-readable name of what holds it ("Quote for Acme Boutique"). */
	label?: string | null;
	note?: string | null;
	expiresAt?: string | null;
	releasedAt?: string | null;
	releaseReason?: ListInventoryHoldsItemReleaseReasonEnum;
	createdAt: string;
	state: ListInventoryHoldsItemStateEnum;
}
export enum ListInventoryHoldsItemSourceKindEnum {
	Manual = 'manual',
	WholesaleQuote = 'wholesale_quote',
	RentalBooking = 'rental_booking',
	LiveLineup = 'live_lineup',
	Cart = 'cart',
	VaultSubmission = 'vault_submission',
	Consignment = 'consignment'
}/**
*/
export enum ListInventoryHoldsItemReleaseReasonEnum {
	Expired = 'expired',
	Cancelled = 'cancelled',
	Superseded = 'superseded',
	Released = 'released',
	Converted = 'converted'
}/**
*/
export enum ListInventoryHoldsItemStateEnum {
	Active = 'active',
	Released = 'released',
	Lapsed = 'lapsed'
}
export function ListInventoryHoldsItemFromJSON(json: any): ListInventoryHoldsItem {
	return ListInventoryHoldsItemFromJSONTyped(json, false);
}
export function ListInventoryHoldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInventoryHoldsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'],
		'unitId': json['unitId'] ?? undefined,
		'qty': json['qty'],
		'sourceKind': json['sourceKind'],
		'sourceId': json['sourceId'] ?? undefined,
		'label': json['label'] ?? undefined,
		'note': json['note'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'releasedAt': json['releasedAt'] ?? undefined,
		'releaseReason': json['releaseReason'] ?? undefined,
		'createdAt': json['createdAt'],
		'state': json['state'],
	};
}
export function ListInventoryHoldsItemToJSON(value?: ListInventoryHoldsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'unitId': value.unitId,
		'qty': value.qty,
		'sourceKind': value.sourceKind,
		'sourceId': value.sourceId,
		'label': value.label,
		'note': value.note,
		'expiresAt': value.expiresAt,
		'releasedAt': value.releasedAt,
		'releaseReason': value.releaseReason,
		'createdAt': value.createdAt,
		'state': value.state,
	};
}
