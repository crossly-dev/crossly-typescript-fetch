export interface CreateOrderLabelPrintResponse {
	mode: string;
	jobId?: string;
	delivered?: boolean;
	shipmentId?: string | null;
	pdfUrl?: string;
	url?: string;
	reason?: string;
	message?: string;
	printedAt?: string;
}
export function CreateOrderLabelPrintResponseFromJSON(json: any): CreateOrderLabelPrintResponse {
	return CreateOrderLabelPrintResponseFromJSONTyped(json, false);
}
export function CreateOrderLabelPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelPrintResponse {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'jobId': json['jobId'] ?? undefined,
		'delivered': json['delivered'] ?? undefined,
		'shipmentId': json['shipmentId'] ?? undefined,
		'pdfUrl': json['pdfUrl'] ?? undefined,
		'url': json['url'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'message': json['message'] ?? undefined,
		'printedAt': json['printedAt'] ?? undefined,
	};
}
export function CreateOrderLabelPrintResponseToJSON(value?: CreateOrderLabelPrintResponse | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'jobId': value.jobId,
		'delivered': value.delivered,
		'shipmentId': value.shipmentId,
		'pdfUrl': value.pdfUrl,
		'url': value.url,
		'reason': value.reason,
		'message': value.message,
		'printedAt': value.printedAt,
	};
}
