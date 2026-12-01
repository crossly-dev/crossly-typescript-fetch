export interface CreateInventoryLabelPrintResponseData {
	mode: string;
	jobId?: string;
	agentId?: string | null;
	template: CreateInventoryLabelPrintResponseDataTemplateEnum;
	count: number;
	delivered?: boolean;
	pdfUrl?: string;
	url?: string;
	reason?: CreateInventoryLabelPrintResponseDataReasonEnum;
	message?: string | null;
}
export enum CreateInventoryLabelPrintResponseDataTemplateEnum {
	SkuQr2x1 = 'sku_qr_2x1',
	SkuBarcode2x1 = 'sku_barcode_2x1',
	Bin4x6 = 'bin_4x6',
	Avery5160 = 'avery_5160'
}/**
*/
export enum CreateInventoryLabelPrintResponseDataReasonEnum {
	Media = 'media',
	NoAgent = 'no_agent',
	Offline = 'offline',
	NotCapable = 'not_capable',
	PdfRequested = 'pdf_requested'
}
export function CreateInventoryLabelPrintResponseDataFromJSON(json: any): CreateInventoryLabelPrintResponseData {
	return CreateInventoryLabelPrintResponseDataFromJSONTyped(json, false);
}
export function CreateInventoryLabelPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryLabelPrintResponseData {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'jobId': json['jobId'] ?? undefined,
		'agentId': json['agentId'] ?? undefined,
		'template': json['template'],
		'count': json['count'],
		'delivered': json['delivered'] ?? undefined,
		'pdfUrl': json['pdfUrl'] ?? undefined,
		'url': json['url'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function CreateInventoryLabelPrintResponseDataToJSON(value?: CreateInventoryLabelPrintResponseData | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'jobId': value.jobId,
		'agentId': value.agentId,
		'template': value.template,
		'count': value.count,
		'delivered': value.delivered,
		'pdfUrl': value.pdfUrl,
		'url': value.url,
		'reason': value.reason,
		'message': value.message,
	};
}
