export interface ListActionLogCallsItem {
	id: string;
	correlationId: string;
	actionEventId?: string | null;
	userId?: string | null;
	platform: string;
	action: string;
	step?: number | null;
	method: string;
	/** Platform HOST only — never the path. */
	host?: string | null;
	statusCode?: number | null;
	ok: boolean;
	latencyMs?: number | null;
	errorClass?: string | null;
	errorMessage?: string | null;
	proxyId?: string | null;
	recipeId?: string | null;
	createdAt: Date;
}
export function ListActionLogCallsItemFromJSON(json: any): ListActionLogCallsItem {
	return ListActionLogCallsItemFromJSONTyped(json, false);
}
export function ListActionLogCallsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogCallsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'correlationId': json['correlationId'],
		'actionEventId': json['actionEventId'] ?? undefined,
		'userId': json['userId'] ?? undefined,
		'platform': json['platform'],
		'action': json['action'],
		'step': json['step'] ?? undefined,
		'method': json['method'],
		'host': json['host'] ?? undefined,
		'statusCode': json['statusCode'] ?? undefined,
		'ok': json['ok'],
		'latencyMs': json['latencyMs'] ?? undefined,
		'errorClass': json['errorClass'] ?? undefined,
		'errorMessage': json['errorMessage'] ?? undefined,
		'proxyId': json['proxyId'] ?? undefined,
		'recipeId': json['recipeId'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListActionLogCallsItemToJSON(value?: ListActionLogCallsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'correlationId': value.correlationId,
		'actionEventId': value.actionEventId,
		'userId': value.userId,
		'platform': value.platform,
		'action': value.action,
		'step': value.step,
		'method': value.method,
		'host': value.host,
		'statusCode': value.statusCode,
		'ok': value.ok,
		'latencyMs': value.latencyMs,
		'errorClass': value.errorClass,
		'errorMessage': value.errorMessage,
		'proxyId': value.proxyId,
		'recipeId': value.recipeId,
		'createdAt': (value.createdAt.toISOString()),
	};
}
