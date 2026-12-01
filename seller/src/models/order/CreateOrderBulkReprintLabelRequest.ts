export interface CreateOrderBulkReprintLabelRequest {
	orderIds: Array<string>;
	size?: CreateOrderBulkReprintLabelRequestSizeEnum;
	flip?: boolean;
}
export enum CreateOrderBulkReprintLabelRequestSizeEnum {
	_4x6 = '4x6',
	Letter = 'letter',
	A4 = 'a4',
	Native = 'native'
}
export function CreateOrderBulkReprintLabelRequestFromJSON(json: any): CreateOrderBulkReprintLabelRequest {
	return CreateOrderBulkReprintLabelRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkReprintLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkReprintLabelRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'size': json['size'] ?? undefined,
		'flip': json['flip'] ?? undefined,
	};
}
export function CreateOrderBulkReprintLabelRequestToJSON(value?: CreateOrderBulkReprintLabelRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'size': value.size,
		'flip': value.flip,
	};
}
