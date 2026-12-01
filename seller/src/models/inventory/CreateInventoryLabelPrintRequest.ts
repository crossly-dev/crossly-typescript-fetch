import { exists } from '../../runtime.ts';
import { CreateInventoryLabelPrintRequestFieldsItem, CreateInventoryLabelPrintRequestFieldsItemFromJSON, CreateInventoryLabelPrintRequestFieldsItemToJSON } from './CreateInventoryLabelPrintRequestFieldsItem.ts';
export interface CreateInventoryLabelPrintRequest {
	itemIds?: Array<string>;
	locationIds?: Array<string>;
	template?: CreateInventoryLabelPrintRequestTemplateEnum;
	fields?: Array<CreateInventoryLabelPrintRequestFieldsItem>;
	copies?: number;
	agentId?: string;
	printerName?: string;
	/** Skip the print station: return the PDF link. */
	pdfOnly?: boolean;
}
export enum CreateInventoryLabelPrintRequestTemplateEnum {
	SkuQr2x1 = 'sku_qr_2x1',
	SkuBarcode2x1 = 'sku_barcode_2x1',
	Bin4x6 = 'bin_4x6',
	Avery5160 = 'avery_5160'
}
export function CreateInventoryLabelPrintRequestFromJSON(json: any): CreateInventoryLabelPrintRequest {
	return CreateInventoryLabelPrintRequestFromJSONTyped(json, false);
}
export function CreateInventoryLabelPrintRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintRequest {
	if (json == null) return json;
	return {
		'itemIds': json['itemIds'] ?? undefined,
		'locationIds': json['locationIds'] ?? undefined,
		'template': json['template'] ?? undefined,
		'fields': !exists(json, 'fields') ? undefined : ((json['fields'] as Array<any>).map(CreateInventoryLabelPrintRequestFieldsItemFromJSON)),
		'copies': json['copies'] ?? undefined,
		'agentId': json['agentId'] ?? undefined,
		'printerName': json['printerName'] ?? undefined,
		'pdfOnly': json['pdfOnly'] ?? undefined,
	};
}
export function CreateInventoryLabelPrintRequestToJSON(value?: CreateInventoryLabelPrintRequest | null): any {
	if (value == null) return value;
	return {
		'itemIds': value.itemIds,
		'locationIds': value.locationIds,
		'template': value.template,
		'fields': value.fields === undefined ? undefined : ((value.fields as Array<any>).map(CreateInventoryLabelPrintRequestFieldsItemToJSON)),
		'copies': value.copies,
		'agentId': value.agentId,
		'printerName': value.printerName,
		'pdfOnly': value.pdfOnly,
	};
}
