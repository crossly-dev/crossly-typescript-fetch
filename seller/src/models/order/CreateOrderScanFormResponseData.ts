import { ListOrderScanFormsItem, ListOrderScanFormsItemFromJSON, ListOrderScanFormsItemToJSON } from './ListOrderScanFormsItem.ts';
export interface CreateOrderScanFormResponseData {
	manifests: Array<ListOrderScanFormsItem>;
	skipped: number;
}
export function CreateOrderScanFormResponseDataFromJSON(json: any): CreateOrderScanFormResponseData {
	return CreateOrderScanFormResponseDataFromJSONTyped(json, false);
}
export function CreateOrderScanFormResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderScanFormResponseData {
	if (json == null) return json;
	return {
		'manifests': ((json['manifests'] as Array<any>).map(ListOrderScanFormsItemFromJSON)),
		'skipped': json['skipped'],
	};
}
export function CreateOrderScanFormResponseDataToJSON(value?: CreateOrderScanFormResponseData | null): any {
	if (value == null) return value;
	return {
		'manifests': ((value.manifests as Array<any>).map(ListOrderScanFormsItemToJSON)),
		'skipped': value.skipped,
	};
}
