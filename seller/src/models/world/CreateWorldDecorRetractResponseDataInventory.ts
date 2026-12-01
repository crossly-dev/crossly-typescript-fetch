import { CreateWorldDecorRetractResponseDataInventoryItems, CreateWorldDecorRetractResponseDataInventoryItemsFromJSON, CreateWorldDecorRetractResponseDataInventoryItemsToJSON } from './CreateWorldDecorRetractResponseDataInventoryItems.ts';
import { CreateWorldDecorRetractResponseDataInventorySpaces, CreateWorldDecorRetractResponseDataInventorySpacesFromJSON, CreateWorldDecorRetractResponseDataInventorySpacesToJSON } from './CreateWorldDecorRetractResponseDataInventorySpaces.ts';
export interface CreateWorldDecorRetractResponseDataInventory {
	available: boolean;
	reason?: string | null;
	items: Array<CreateWorldDecorRetractResponseDataInventoryItems>;
	/** Every space the person dresses, so a client can offer "Place in...". */
	spaces: Array<CreateWorldDecorRetractResponseDataInventorySpaces>;
}
export function CreateWorldDecorRetractResponseDataInventoryFromJSON(json: any): CreateWorldDecorRetractResponseDataInventory {
	return CreateWorldDecorRetractResponseDataInventoryFromJSONTyped(json, false);
}
export function CreateWorldDecorRetractResponseDataInventoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractResponseDataInventory {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'items': ((json['items'] as Array<any>).map(CreateWorldDecorRetractResponseDataInventoryItemsFromJSON)),
		'spaces': ((json['spaces'] as Array<any>).map(CreateWorldDecorRetractResponseDataInventorySpacesFromJSON)),
	};
}
export function CreateWorldDecorRetractResponseDataInventoryToJSON(value?: CreateWorldDecorRetractResponseDataInventory | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'items': ((value.items as Array<any>).map(CreateWorldDecorRetractResponseDataInventoryItemsToJSON)),
		'spaces': ((value.spaces as Array<any>).map(CreateWorldDecorRetractResponseDataInventorySpacesToJSON)),
	};
}
