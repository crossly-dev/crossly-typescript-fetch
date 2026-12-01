import { exists } from '../../runtime.ts';
import { CreateRestockOrderRequestLinesNewItem, CreateRestockOrderRequestLinesNewItemFromJSON, CreateRestockOrderRequestLinesNewItemToJSON } from './CreateRestockOrderRequestLinesNewItem.ts';
export interface CreateRestockOrderRequestLines {
	qty: number;
	unitCostCents: number;
	/** An existing item to restock. */
	inventoryItemId?: string;
	newItem?: CreateRestockOrderRequestLinesNewItem;
}
export function CreateRestockOrderRequestLinesFromJSON(json: any): CreateRestockOrderRequestLines {
	return CreateRestockOrderRequestLinesFromJSONTyped(json, false);
}
export function CreateRestockOrderRequestLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderRequestLines {
	if (json == null) return json;
	return {
		'qty': json['qty'],
		'unitCostCents': json['unitCostCents'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'newItem': !exists(json, 'newItem') ? undefined : CreateRestockOrderRequestLinesNewItemFromJSON(json['newItem']),
	};
}
export function CreateRestockOrderRequestLinesToJSON(value?: CreateRestockOrderRequestLines | null): any {
	if (value == null) return value;
	return {
		'qty': value.qty,
		'unitCostCents': value.unitCostCents,
		'inventoryItemId': value.inventoryItemId,
		'newItem': CreateRestockOrderRequestLinesNewItemToJSON(value.newItem),
	};
}
