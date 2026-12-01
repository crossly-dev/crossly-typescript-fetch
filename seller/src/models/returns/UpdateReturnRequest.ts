export interface UpdateReturnRequest {
	reasonCode?: UpdateReturnRequestReasonCodeEnum;
	/** Cents the seller keeps from the refund. null clears it. */
	restockingFeeCents?: number | null;
	refundOnReceipt?: boolean;
	status?: UpdateReturnRequestStatusEnum;
	reason?: string;
	notes?: string;
	restockedToInventoryItemId?: string | null;
}
export enum UpdateReturnRequestReasonCodeEnum {
	Other = 'other',
	ChangedMind = 'changed_mind',
	NotAsDescribed = 'not_as_described',
	WrongSize = 'wrong_size',
	DamagedInTransit = 'damaged_in_transit',
	CounterfeitClaim = 'counterfeit_claim'
}/**
*/
export enum UpdateReturnRequestStatusEnum {
	Cancelled = 'cancelled',
	Requested = 'requested',
	Received = 'received',
	Damaged = 'damaged',
	Inspected = 'inspected',
	InTransit = 'in_transit',
	Restocked = 'restocked',
	Resold = 'resold'
}
export function UpdateReturnRequestFromJSON(json: any): UpdateReturnRequest {
	return UpdateReturnRequestFromJSONTyped(json, false);
}
export function UpdateReturnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateReturnRequest {
	if (json == null) return json;
	return {
		'reasonCode': json['reasonCode'] ?? undefined,
		'restockingFeeCents': json['restockingFeeCents'] ?? undefined,
		'refundOnReceipt': json['refundOnReceipt'] ?? undefined,
		'status': json['status'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'restockedToInventoryItemId': json['restockedToInventoryItemId'] ?? undefined,
	};
}
export function UpdateReturnRequestToJSON(value?: UpdateReturnRequest | null): any {
	if (value == null) return value;
	return {
		'reasonCode': value.reasonCode,
		'restockingFeeCents': value.restockingFeeCents,
		'refundOnReceipt': value.refundOnReceipt,
		'status': value.status,
		'reason': value.reason,
		'notes': value.notes,
		'restockedToInventoryItemId': value.restockedToInventoryItemId,
	};
}
