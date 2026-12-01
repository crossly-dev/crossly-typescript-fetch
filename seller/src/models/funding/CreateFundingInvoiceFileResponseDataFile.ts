export interface CreateFundingInvoiceFileResponseDataFile {
	id: string;
	fileName: string;
	contentType: string;
	sizeBytes: number;
	status: string;
	createdAt: string;
}
export function CreateFundingInvoiceFileResponseDataFileFromJSON(json: any): CreateFundingInvoiceFileResponseDataFile {
	return CreateFundingInvoiceFileResponseDataFileFromJSONTyped(json, false);
}
export function CreateFundingInvoiceFileResponseDataFileFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingInvoiceFileResponseDataFile {
	if (json == null) return json;
	return {
		'id': json['id'],
		'fileName': json['fileName'],
		'contentType': json['contentType'],
		'sizeBytes': json['sizeBytes'],
		'status': json['status'],
		'createdAt': json['createdAt'],
	};
}
export function CreateFundingInvoiceFileResponseDataFileToJSON(value?: CreateFundingInvoiceFileResponseDataFile | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'fileName': value.fileName,
		'contentType': value.contentType,
		'sizeBytes': value.sizeBytes,
		'status': value.status,
		'createdAt': value.createdAt,
	};
}
