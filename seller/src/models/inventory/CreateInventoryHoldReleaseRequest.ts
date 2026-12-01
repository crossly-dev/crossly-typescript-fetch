export interface CreateInventoryHoldReleaseRequest {
	/** `released` (default): freed early. `cancelled`: the program it was held for fell through. */
	reason?: CreateInventoryHoldReleaseRequestReasonEnum;
}
export enum CreateInventoryHoldReleaseRequestReasonEnum {
	Cancelled = 'cancelled',
	Released = 'released'
}
export function CreateInventoryHoldReleaseRequestFromJSON(json: any): CreateInventoryHoldReleaseRequest {
	return CreateInventoryHoldReleaseRequestFromJSONTyped(json, false);
}
export function CreateInventoryHoldReleaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryHoldReleaseRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateInventoryHoldReleaseRequestToJSON(value?: CreateInventoryHoldReleaseRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
	};
}
