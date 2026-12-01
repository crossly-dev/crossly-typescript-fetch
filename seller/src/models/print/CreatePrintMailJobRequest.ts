export interface CreatePrintMailJobRequest {
	collectionId: string;
	credentialId: string;
	format: CreatePrintMailJobRequestFormatEnum;
	handles?: Array<string>;
	addresses?: Array<{ [key: string]: any; }>;
	attestAddresses?: boolean;
}
export enum CreatePrintMailJobRequestFormatEnum {
	Postcard4x6 = 'postcard_4x6',
	Postcard6x9 = 'postcard_6x9',
	Postcard6x11 = 'postcard_6x11',
	Booklet8x5 = 'booklet_8x5'
}
export function CreatePrintMailJobRequestFromJSON(json: any): CreatePrintMailJobRequest {
	return CreatePrintMailJobRequestFromJSONTyped(json, false);
}
export function CreatePrintMailJobRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobRequest {
	if (json == null) return json;
	return {
		'collectionId': json['collectionId'],
		'credentialId': json['credentialId'],
		'format': json['format'],
		'handles': json['handles'] ?? undefined,
		'addresses': json['addresses'] ?? undefined,
		'attestAddresses': json['attestAddresses'] ?? undefined,
	};
}
export function CreatePrintMailJobRequestToJSON(value?: CreatePrintMailJobRequest | null): any {
	if (value == null) return value;
	return {
		'collectionId': value.collectionId,
		'credentialId': value.credentialId,
		'format': value.format,
		'handles': value.handles,
		'addresses': value.addresses,
		'attestAddresses': value.attestAddresses,
	};
}
