import { GetVaultMarketProofOfReserveMeResponseEntriesFields, GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSON, GetVaultMarketProofOfReserveMeResponseEntriesFieldsToJSON } from './GetVaultMarketProofOfReserveMeResponseEntriesFields.ts';
export interface GetVaultMarketProofOfReserveMeResponseEntries {
	leafIndex: number;
	receiptNo?: string | null;
	fields: GetVaultMarketProofOfReserveMeResponseEntriesFields;
	salt: string;
	ownerCommitment: string;
	leafHash: string;
	proof: Array<{ [key: string]: any; }>;
}
export function GetVaultMarketProofOfReserveMeResponseEntriesFromJSON(json: any): GetVaultMarketProofOfReserveMeResponseEntries {
	return GetVaultMarketProofOfReserveMeResponseEntriesFromJSONTyped(json, false);
}
export function GetVaultMarketProofOfReserveMeResponseEntriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveMeResponseEntries {
	if (json == null) return json;
	return {
		'leafIndex': json['leafIndex'],
		'receiptNo': json['receiptNo'] ?? undefined,
		'fields': GetVaultMarketProofOfReserveMeResponseEntriesFieldsFromJSON(json['fields']),
		'salt': json['salt'],
		'ownerCommitment': json['ownerCommitment'],
		'leafHash': json['leafHash'],
		'proof': json['proof'],
	};
}
export function GetVaultMarketProofOfReserveMeResponseEntriesToJSON(value?: GetVaultMarketProofOfReserveMeResponseEntries | null): any {
	if (value == null) return value;
	return {
		'leafIndex': value.leafIndex,
		'receiptNo': value.receiptNo,
		'fields': GetVaultMarketProofOfReserveMeResponseEntriesFieldsToJSON(value.fields),
		'salt': value.salt,
		'ownerCommitment': value.ownerCommitment,
		'leafHash': value.leafHash,
		'proof': value.proof,
	};
}
