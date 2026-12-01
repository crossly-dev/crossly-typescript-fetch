export interface CreateReturnRequest {
	orderId: string;
	reasonCode?: CreateReturnRequestReasonCodeEnum;
	/** Cents the seller keeps from the refund. null clears it. */
	restockingFeeCents?: number | null;
	refundOnReceipt?: boolean;
	reason?: string;
}
export enum CreateReturnRequestReasonCodeEnum {
	Other = 'other',
	ChangedMind = 'changed_mind',
	NotAsDescribed = 'not_as_described',
	WrongSize = 'wrong_size',
	DamagedInTransit = 'damaged_in_transit',
	CounterfeitClaim = 'counterfeit_claim'
}
export function CreateReturnRequestFromJSON(json: any): CreateReturnRequest {
	return CreateReturnRequestFromJSONTyped(json, false);
}
export function CreateReturnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnRequest {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'reasonCode': json['reasonCode'] ?? undefined,
		'restockingFeeCents': json['restockingFeeCents'] ?? undefined,
		'refundOnReceipt': json['refundOnReceipt'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateReturnRequestToJSON(value?: CreateReturnRequest | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'reasonCode': value.reasonCode,
		'restockingFeeCents': value.restockingFeeCents,
		'refundOnReceipt': value.refundOnReceipt,
		'reason': value.reason,
	};
}
