export interface CreatePassportPrintRequest {
	passportIds: Array<string>;
	template: string;
	agentId?: string;
	printerName?: string;
	copies?: number;
	pdfOnly?: boolean;
}
export function CreatePassportPrintRequestFromJSON(json: any): CreatePassportPrintRequest {
	return CreatePassportPrintRequestFromJSONTyped(json, false);
}
export function CreatePassportPrintRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintRequest {
	if (json == null) return json;
	return {
		'passportIds': json['passportIds'],
		'template': json['template'],
		'agentId': json['agentId'] ?? undefined,
		'printerName': json['printerName'] ?? undefined,
		'copies': json['copies'] ?? undefined,
		'pdfOnly': json['pdfOnly'] ?? undefined,
	};
}
export function CreatePassportPrintRequestToJSON(value?: CreatePassportPrintRequest | null): any {
	if (value == null) return value;
	return {
		'passportIds': value.passportIds,
		'template': value.template,
		'agentId': value.agentId,
		'printerName': value.printerName,
		'copies': value.copies,
		'pdfOnly': value.pdfOnly,
	};
}
