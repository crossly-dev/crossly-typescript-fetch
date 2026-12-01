export interface CreateCbxReserveRequest {
	reserveTokenAccount: string;
	approveTxSig?: string;
}
export function CreateCbxReserveRequestFromJSON(json: any): CreateCbxReserveRequest {
	return CreateCbxReserveRequestFromJSONTyped(json, false);
}
export function CreateCbxReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxReserveRequest {
	if (json == null) return json;
	return {
		'reserveTokenAccount': json['reserveTokenAccount'],
		'approveTxSig': json['approveTxSig'] ?? undefined,
	};
}
export function CreateCbxReserveRequestToJSON(value?: CreateCbxReserveRequest | null): any {
	if (value == null) return value;
	return {
		'reserveTokenAccount': value.reserveTokenAccount,
		'approveTxSig': value.approveTxSig,
	};
}
