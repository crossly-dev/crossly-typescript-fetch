import { CreateWorldDecorRetractResponseDataInventorySpaces, CreateWorldDecorRetractResponseDataInventorySpacesFromJSON, CreateWorldDecorRetractResponseDataInventorySpacesToJSON } from './CreateWorldDecorRetractResponseDataInventorySpaces.ts';
export interface ListWorldDecorInventoryItemPlacements {
	space: CreateWorldDecorRetractResponseDataInventorySpaces;
	/** Copies in use there: placements of a prop, 1 for a finish. */
	count: number;
}
export function ListWorldDecorInventoryItemPlacementsFromJSON(json: any): ListWorldDecorInventoryItemPlacements {
	return ListWorldDecorInventoryItemPlacementsFromJSONTyped(json, false);
}
export function ListWorldDecorInventoryItemPlacementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorInventoryItemPlacements {
	if (json == null) return json;
	return {
		'space': CreateWorldDecorRetractResponseDataInventorySpacesFromJSON(json['space']),
		'count': json['count'],
	};
}
export function ListWorldDecorInventoryItemPlacementsToJSON(value?: ListWorldDecorInventoryItemPlacements | null): any {
	if (value == null) return value;
	return {
		'space': CreateWorldDecorRetractResponseDataInventorySpacesToJSON(value.space),
		'count': value.count,
	};
}
