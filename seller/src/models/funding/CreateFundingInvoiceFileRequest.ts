export interface CreateFundingInvoiceFileRequest {
	fileName: string;
	contentType: string;
	contentLength: number;
}
export function CreateFundingInvoiceFileRequestFromJSON(json: any): CreateFundingInvoiceFileRequest {
	return CreateFundingInvoiceFileRequestFromJSONTyped(json, false);
}
export function CreateFundingInvoiceFileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileRequest {
	if (json == null) return json;
	return {
		'fileName': json['fileName'],
		'contentType': json['contentType'],
		'contentLength': json['contentLength'],
	};
}
export function CreateFundingInvoiceFileRequestToJSON(value?: CreateFundingInvoiceFileRequest | null): any {
	if (value == null) return value;
	return {
		'fileName': value.fileName,
		'contentType': value.contentType,
		'contentLength': value.contentLength,
	};
}
