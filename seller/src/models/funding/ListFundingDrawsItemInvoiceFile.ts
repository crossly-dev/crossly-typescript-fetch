export interface ListFundingDrawsItemInvoiceFile {
	id: string;
	fileName: string;
	contentType: string;
	sizeBytes: number;
}
export function ListFundingDrawsItemInvoiceFileFromJSON(json: any): ListFundingDrawsItemInvoiceFile {
	return ListFundingDrawsItemInvoiceFileFromJSONTyped(json, false);
}
export function ListFundingDrawsItemInvoiceFileFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingDrawsItemInvoiceFile {
	if (json == null) return json;
	return {
		'id': json['id'],
		'fileName': json['fileName'],
		'contentType': json['contentType'],
		'sizeBytes': json['sizeBytes'],
	};
}
export function ListFundingDrawsItemInvoiceFileToJSON(value?: ListFundingDrawsItemInvoiceFile | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'fileName': value.fileName,
		'contentType': value.contentType,
		'sizeBytes': value.sizeBytes,
	};
}
