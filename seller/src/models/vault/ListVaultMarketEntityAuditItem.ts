export interface ListVaultMarketEntityAuditItem {
	seq: number;
	prevHash: string;
	hash: string;
	at: string;
	kind: string;
	actorUserId?: string | null;
	accountId?: string | null;
	entityId?: string | null;
	apiKeyId?: string | null;
	ip?: string | null;
	sessionId?: string | null;
	source: string;
	refType?: string | null;
	refId?: string | null;
	detail?: { [key: string]: any; } | null;
}
export function ListVaultMarketEntityAuditItemFromJSON(json: any): ListVaultMarketEntityAuditItem {
	return ListVaultMarketEntityAuditItemFromJSONTyped(json, false);
}
export function ListVaultMarketEntityAuditItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEntityAuditItem {
	if (json == null) return json;
	return {
		'seq': json['seq'],
		'prevHash': json['prevHash'],
		'hash': json['hash'],
		'at': json['at'],
		'kind': json['kind'],
		'actorUserId': json['actorUserId'] ?? undefined,
		'accountId': json['accountId'] ?? undefined,
		'entityId': json['entityId'] ?? undefined,
		'apiKeyId': json['apiKeyId'] ?? undefined,
		'ip': json['ip'] ?? undefined,
		'sessionId': json['sessionId'] ?? undefined,
		'source': json['source'],
		'refType': json['refType'] ?? undefined,
		'refId': json['refId'] ?? undefined,
		'detail': json['detail'] ?? undefined,
	};
}
export function ListVaultMarketEntityAuditItemToJSON(value?: ListVaultMarketEntityAuditItem | null): any {
	if (value == null) return value;
	return {
		'seq': value.seq,
		'prevHash': value.prevHash,
		'hash': value.hash,
		'at': value.at,
		'kind': value.kind,
		'actorUserId': value.actorUserId,
		'accountId': value.accountId,
		'entityId': value.entityId,
		'apiKeyId': value.apiKeyId,
		'ip': value.ip,
		'sessionId': value.sessionId,
		'source': value.source,
		'refType': value.refType,
		'refId': value.refId,
		'detail': value.detail,
	};
}
