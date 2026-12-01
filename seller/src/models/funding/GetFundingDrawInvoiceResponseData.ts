import { CreateFundingInvoiceFileResponseDataFile, CreateFundingInvoiceFileResponseDataFileFromJSON, CreateFundingInvoiceFileResponseDataFileToJSON } from './CreateFundingInvoiceFileResponseDataFile.ts';
export interface GetFundingDrawInvoiceResponseData {
	file: CreateFundingInvoiceFileResponseDataFile;
	url: string;
	expiresInSeconds: number;
}
export function GetFundingDrawInvoiceResponseDataFromJSON(json: any): GetFundingDrawInvoiceResponseData {
	return GetFundingDrawInvoiceResponseDataFromJSONTyped(json, false);
}
export function GetFundingDrawInvoiceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingDrawInvoiceResponseData {
	if (json == null) return json;
	return {
		'file': CreateFundingInvoiceFileResponseDataFileFromJSON(json['file']),
		'url': json['url'],
		'expiresInSeconds': json['expiresInSeconds'],
	};
}
export function GetFundingDrawInvoiceResponseDataToJSON(value?: GetFundingDrawInvoiceResponseData | null): any {
	if (value == null) return value;
	return {
		'file': CreateFundingInvoiceFileResponseDataFileToJSON(value.file),
		'url': value.url,
		'expiresInSeconds': value.expiresInSeconds,
	};
}
