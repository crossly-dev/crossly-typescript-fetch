export interface CreateInventoryAdjustRequest {
	reason: CreateInventoryAdjustRequestReasonEnum;
	/** A signed change to Available. Send this or setTo. */
	delta?: number;
	/** The Available count to end at. */
	setTo?: number;
	note?: string | null;
	/** Identified units to mark written off (damaged, lost, written_off). */
	unitIds?: Array<string>;
	/** Push the new count to the marketplaces. Default true. */
	syncMarketplaces?: boolean;
}
export enum CreateInventoryAdjustRequestReasonEnum {
	Lost = 'lost',
	Received = 'received',
	Found = 'found',
	Returned = 'returned',
	Recount = 'recount',
	Damaged = 'damaged',
	WrittenOff = 'written_off',
	Transfer = 'transfer',
	Correction = 'correction'
}
export function CreateInventoryAdjustRequestFromJSON(json: any): CreateInventoryAdjustRequest {
	return CreateInventoryAdjustRequestFromJSONTyped(json, false);
}
export function CreateInventoryAdjustRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryAdjustRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'delta': json['delta'] ?? undefined,
		'setTo': json['setTo'] ?? undefined,
		'note': json['note'] ?? undefined,
		'unitIds': json['unitIds'] ?? undefined,
		'syncMarketplaces': json['syncMarketplaces'] ?? undefined,
	};
}
export function CreateInventoryAdjustRequestToJSON(value?: CreateInventoryAdjustRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'delta': value.delta,
		'setTo': value.setTo,
		'note': value.note,
		'unitIds': value.unitIds,
		'syncMarketplaces': value.syncMarketplaces,
	};
}
