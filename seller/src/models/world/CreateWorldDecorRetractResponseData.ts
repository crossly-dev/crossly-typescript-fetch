import { CreateWorldDecorRetractResponseDataInventory, CreateWorldDecorRetractResponseDataInventoryFromJSON, CreateWorldDecorRetractResponseDataInventoryToJSON } from './CreateWorldDecorRetractResponseDataInventory.ts';
export interface CreateWorldDecorRetractResponseData {
	inventory: CreateWorldDecorRetractResponseDataInventory;
	retracted: boolean;
}
export function CreateWorldDecorRetractResponseDataFromJSON(json: any): CreateWorldDecorRetractResponseData {
	return CreateWorldDecorRetractResponseDataFromJSONTyped(json, false);
}
export function CreateWorldDecorRetractResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractResponseData {
	if (json == null) return json;
	return {
		'inventory': CreateWorldDecorRetractResponseDataInventoryFromJSON(json['inventory']),
		'retracted': json['retracted'],
	};
}
export function CreateWorldDecorRetractResponseDataToJSON(value?: CreateWorldDecorRetractResponseData | null): any {
	if (value == null) return value;
	return {
		'inventory': CreateWorldDecorRetractResponseDataInventoryToJSON(value.inventory),
		'retracted': value.retracted,
	};
}
