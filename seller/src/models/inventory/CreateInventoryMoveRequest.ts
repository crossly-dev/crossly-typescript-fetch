export interface CreateInventoryMoveRequest {
	/** The location to move them to; null clears their location. */
	locationId: string | null;
	/** Inventory item ids to move (their location and storage bin). */
	ids?: Array<string>;
	/** Identified unit ids to place, for copies of one item kept in different bins. */
	unitIds?: Array<string>;
}
export function CreateInventoryMoveRequestFromJSON(json: any): CreateInventoryMoveRequest {
	return CreateInventoryMoveRequestFromJSONTyped(json, false);
}
export function CreateInventoryMoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryMoveRequest {
	if (json == null) return json;
	return {
		'locationId': json['locationId'],
		'ids': json['ids'] ?? undefined,
		'unitIds': json['unitIds'] ?? undefined,
	};
}
export function CreateInventoryMoveRequestToJSON(value?: CreateInventoryMoveRequest | null): any {
	if (value == null) return value;
	return {
		'locationId': value.locationId,
		'ids': value.ids,
		'unitIds': value.unitIds,
	};
}
