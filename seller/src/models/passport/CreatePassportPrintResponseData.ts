export interface CreatePassportPrintResponseData {
	mode: string;
	jobId?: string;
	agentId?: string | null;
	template: CreatePassportPrintResponseDataTemplateEnum;
	delivered?: boolean;
	pdfUrl?: string;
	url?: string;
	reason?: CreatePassportPrintResponseDataReasonEnum;
	message?: string | null;
	installUrl?: string;
}
export enum CreatePassportPrintResponseDataTemplateEnum {
	Sticker2in = 'sticker-2in',
	Sticker1in = 'sticker-1in',
	Label4x6 = 'label-4x6',
	HangTag = 'hang-tag',
	SheetLetter = 'sheet-letter',
	SheetA4 = 'sheet-a4',
	TransferCard = 'transfer-card'
}/**
*/
export enum CreatePassportPrintResponseDataReasonEnum {
	Media = 'media',
	NoAgent = 'no_agent',
	Offline = 'offline',
	NotCapable = 'not_capable',
	PdfRequested = 'pdf_requested'
}
export function CreatePassportPrintResponseDataFromJSON(json: any): CreatePassportPrintResponseData {
	return CreatePassportPrintResponseDataFromJSONTyped(json, false);
}
export function CreatePassportPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintResponseData {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'jobId': json['jobId'] ?? undefined,
		'agentId': json['agentId'] ?? undefined,
		'template': json['template'],
		'delivered': json['delivered'] ?? undefined,
		'pdfUrl': json['pdfUrl'] ?? undefined,
		'url': json['url'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'message': json['message'] ?? undefined,
		'installUrl': json['installUrl'] ?? undefined,
	};
}
export function CreatePassportPrintResponseDataToJSON(value?: CreatePassportPrintResponseData | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'jobId': value.jobId,
		'agentId': value.agentId,
		'template': value.template,
		'delivered': value.delivered,
		'pdfUrl': value.pdfUrl,
		'url': value.url,
		'reason': value.reason,
		'message': value.message,
		'installUrl': value.installUrl,
	};
}
