export interface CreateInventoryMoveResponseData {
	locationId?: string | null;
	moved: number;
	unitsMoved: number;
	/** Ids that are not the seller's (or do not exist): skipped. */
	skipped: Array<string>;
}
export function CreateInventoryMoveResponseDataFromJSON(json: any): CreateInventoryMoveResponseData {
	return CreateInventoryMoveResponseDataFromJSONTyped(json, false);
}
export function CreateInventoryMoveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveResponseData {
	if (json == null) return json;
	return {
		'locationId': json['locationId'] ?? undefined,
		'moved': json['moved'],
		'unitsMoved': json['unitsMoved'],
		'skipped': json['skipped'],
	};
}
export function CreateInventoryMoveResponseDataToJSON(value?: CreateInventoryMoveResponseData | null): any {
	if (value == null) return value;
	return {
		'locationId': value.locationId,
		'moved': value.moved,
		'unitsMoved': value.unitsMoved,
		'skipped': value.skipped,
	};
}
