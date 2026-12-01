import { CreateSourcingReceiptRequestItems, CreateSourcingReceiptRequestItemsFromJSON, CreateSourcingReceiptRequestItemsToJSON } from './CreateSourcingReceiptRequestItems.ts';
export interface CreateSourcingReceiptRequest {
	vendor: string | null;
	dateIso: string | null;
	items: Array<CreateSourcingReceiptRequestItems>;
	sourceImageUrl: string | null;
}
export function CreateSourcingReceiptRequestFromJSON(json: any): CreateSourcingReceiptRequest {
	return CreateSourcingReceiptRequestFromJSONTyped(json, false);
}
export function CreateSourcingReceiptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSourcingReceiptRequest {
	if (json == null) return json;
	return {
		'vendor': json['vendor'],
		'dateIso': json['dateIso'],
		'items': ((json['items'] as Array<any>).map(CreateSourcingReceiptRequestItemsFromJSON)),
		'sourceImageUrl': json['sourceImageUrl'],
	};
}
export function CreateSourcingReceiptRequestToJSON(value?: CreateSourcingReceiptRequest | null): any {
	if (value == null) return value;
	return {
		'vendor': value.vendor,
		'dateIso': value.dateIso,
		'items': ((value.items as Array<any>).map(CreateSourcingReceiptRequestItemsToJSON)),
		'sourceImageUrl': value.sourceImageUrl,
	};
}
