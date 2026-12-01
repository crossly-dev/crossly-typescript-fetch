import { exists } from '../../runtime.ts';
import { CreateOrderPackScanResponseOneOf1Expected, CreateOrderPackScanResponseOneOf1ExpectedFromJSON, CreateOrderPackScanResponseOneOf1ExpectedToJSON } from '../order/CreateOrderPackScanResponseOneOf1Expected.ts';
export interface GetRestockOrderResponseDataLines {
	id: string;
	inventoryItemId?: string | null;
	newItem?: CreateOrderPackScanResponseOneOf1Expected | null;
	title: string;
	sku?: string | null;
	image?: string | null;
	qty: number;
	unitCostCents: number;
	receivedQty: number;
	/** Units still due. */
	outstandingQty: number;
	/** This line's share of the order's shipping. */
	shippingShareCents: number;
	/** Unit cost + shipping share per unit: the cost each unit is received at. */
	landedUnitCostCents: number;
}
export function GetRestockOrderResponseDataLinesFromJSON(json: any): GetRestockOrderResponseDataLines {
	return GetRestockOrderResponseDataLinesFromJSONTyped(json, false);
}
export function GetRestockOrderResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockOrderResponseDataLines {
	if (json == null) return json;
	return {
		'id': json['id'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'newItem': !exists(json, 'newItem') ? undefined : CreateOrderPackScanResponseOneOf1ExpectedFromJSON(json['newItem']),
		'title': json['title'],
		'sku': json['sku'] ?? undefined,
		'image': json['image'] ?? undefined,
		'qty': json['qty'],
		'unitCostCents': json['unitCostCents'],
		'receivedQty': json['receivedQty'],
		'outstandingQty': json['outstandingQty'],
		'shippingShareCents': json['shippingShareCents'],
		'landedUnitCostCents': json['landedUnitCostCents'],
	};
}
export function GetRestockOrderResponseDataLinesToJSON(value?: GetRestockOrderResponseDataLines | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'newItem': CreateOrderPackScanResponseOneOf1ExpectedToJSON(value.newItem),
		'title': value.title,
		'sku': value.sku,
		'image': value.image,
		'qty': value.qty,
		'unitCostCents': value.unitCostCents,
		'receivedQty': value.receivedQty,
		'outstandingQty': value.outstandingQty,
		'shippingShareCents': value.shippingShareCents,
		'landedUnitCostCents': value.landedUnitCostCents,
	};
}
