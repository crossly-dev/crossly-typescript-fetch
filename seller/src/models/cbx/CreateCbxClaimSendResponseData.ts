export interface CreateCbxClaimSendResponseData {
	status: CreateCbxClaimSendResponseDataStatusEnum;
	txSig?: string | null;
	reason?: string | null;
}
export enum CreateCbxClaimSendResponseDataStatusEnum {
	Confirmed = 'confirmed',
	Failed = 'failed',
	Unconfirmed = 'unconfirmed'
}
export function CreateCbxClaimSendResponseDataFromJSON(json: any): CreateCbxClaimSendResponseData {
	return CreateCbxClaimSendResponseDataFromJSONTyped(json, false);
}
export function CreateCbxClaimSendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimSendResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'txSig': json['txSig'] ?? undefined,
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateCbxClaimSendResponseDataToJSON(value?: CreateCbxClaimSendResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'txSig': value.txSig,
		'reason': value.reason,
	};
}
