export interface GetVaultReceiptResponseEvents {
	ref?: string | null;
	actor?: string | null;
	fromUserId?: string | null;
	toUserId?: string | null;
	seq: number;
	kind: string;
	status: string;
	holderHash: string;
	at: string;
	prevHash: string;
	hash: string;
}
export function GetVaultReceiptResponseEventsFromJSON(json: any): GetVaultReceiptResponseEvents {
	return GetVaultReceiptResponseEventsFromJSONTyped(json, false);
}
export function GetVaultReceiptResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptResponseEvents {
	if (json == null) return json;
	return {
		'ref': json['ref'] ?? undefined,
		'actor': json['actor'] ?? undefined,
		'fromUserId': json['fromUserId'] ?? undefined,
		'toUserId': json['toUserId'] ?? undefined,
		'seq': json['seq'],
		'kind': json['kind'],
		'status': json['status'],
		'holderHash': json['holderHash'],
		'at': json['at'],
		'prevHash': json['prevHash'],
		'hash': json['hash'],
	};
}
export function GetVaultReceiptResponseEventsToJSON(value?: GetVaultReceiptResponseEvents | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'actor': value.actor,
		'fromUserId': value.fromUserId,
		'toUserId': value.toUserId,
		'seq': value.seq,
		'kind': value.kind,
		'status': value.status,
		'holderHash': value.holderHash,
		'at': value.at,
		'prevHash': value.prevHash,
		'hash': value.hash,
	};
}
