export interface CreateOrderLabelPrintRequest {
	parcelId?: string;
	size?: CreateOrderLabelPrintRequestSizeEnum;
	agentId?: string;
	printerName?: string;
	copies?: number;
	reprint?: boolean;
}
export enum CreateOrderLabelPrintRequestSizeEnum {
	_4x6 = '4x6',
	Letter = 'letter',
	A4 = 'a4'
}
export function CreateOrderLabelPrintRequestFromJSON(json: any): CreateOrderLabelPrintRequest {
	return CreateOrderLabelPrintRequestFromJSONTyped(json, false);
}
export function CreateOrderLabelPrintRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelPrintRequest {
	if (json == null) return json;
	return {
		'parcelId': json['parcelId'] ?? undefined,
		'size': json['size'] ?? undefined,
		'agentId': json['agentId'] ?? undefined,
		'printerName': json['printerName'] ?? undefined,
		'copies': json['copies'] ?? undefined,
		'reprint': json['reprint'] ?? undefined,
	};
}
export function CreateOrderLabelPrintRequestToJSON(value?: CreateOrderLabelPrintRequest | null): any {
	if (value == null) return value;
	return {
		'parcelId': value.parcelId,
		'size': value.size,
		'agentId': value.agentId,
		'printerName': value.printerName,
		'copies': value.copies,
		'reprint': value.reprint,
	};
}
