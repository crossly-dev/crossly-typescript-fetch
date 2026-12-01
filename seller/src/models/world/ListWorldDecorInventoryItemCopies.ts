export interface ListWorldDecorInventoryItemCopies {
	ownershipId: string;
	editionNumber?: number | null;
}
export function ListWorldDecorInventoryItemCopiesFromJSON(json: any): ListWorldDecorInventoryItemCopies {
	return ListWorldDecorInventoryItemCopiesFromJSONTyped(json, false);
}
export function ListWorldDecorInventoryItemCopiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryItemCopies {
	if (json == null) return json;
	return {
		'ownershipId': json['ownershipId'],
		'editionNumber': json['editionNumber'] ?? undefined,
	};
}
export function ListWorldDecorInventoryItemCopiesToJSON(value?: ListWorldDecorInventoryItemCopies | null): any {
	if (value == null) return value;
	return {
		'ownershipId': value.ownershipId,
		'editionNumber': value.editionNumber,
	};
}
