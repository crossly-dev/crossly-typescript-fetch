export interface GetEmailEventResponseDataMailbox {
	id: string;
	provider: string;
	email: string;
	label?: string | null;
	host?: string | null;
	port?: number | null;
	imapPreset?: string | null;
	storefrontId?: string | null;
	isActive: boolean;
	paused: boolean;
	pausedAt?: string | null;
	/** null = every marketplace Crossly reads email from. */
	watchedPlatforms?: Array<string> | null;
	health: GetEmailEventResponseDataMailboxHealthEnum;
	/** A sentence of ours (never the server's text), null when healthy. */
	healthMessage?: string | null;
	needsReconnect: boolean;
	/** Push notifications live (Gmail Pub/Sub, Outlook Graph); else polled every 10 minutes. */
	push: boolean;
	lastSyncedAt?: string | null;
	lastScanAt?: string | null;
	lastScanFound?: number | null;
	lastErrorAt?: string | null;
	createdAt?: string | null;
}
export enum GetEmailEventResponseDataMailboxHealthEnum {
	Paused = 'paused',
	Ok = 'ok',
	Trouble = 'trouble',
	NeedsReconnect = 'needs_reconnect'
}
export function GetEmailEventResponseDataMailboxFromJSON(json: any): GetEmailEventResponseDataMailbox {
	return GetEmailEventResponseDataMailboxFromJSONTyped(json, false);
}
export function GetEmailEventResponseDataMailboxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataMailbox {
	if (json == null) return json;
	return {
		'id': json['id'],
		'provider': json['provider'],
		'email': json['email'],
		'label': json['label'] ?? undefined,
		'host': json['host'] ?? undefined,
		'port': json['port'] ?? undefined,
		'imapPreset': json['imapPreset'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'isActive': json['isActive'],
		'paused': json['paused'],
		'pausedAt': json['pausedAt'] ?? undefined,
		'watchedPlatforms': json['watchedPlatforms'] ?? undefined,
		'health': json['health'],
		'healthMessage': json['healthMessage'] ?? undefined,
		'needsReconnect': json['needsReconnect'],
		'push': json['push'],
		'lastSyncedAt': json['lastSyncedAt'] ?? undefined,
		'lastScanAt': json['lastScanAt'] ?? undefined,
		'lastScanFound': json['lastScanFound'] ?? undefined,
		'lastErrorAt': json['lastErrorAt'] ?? undefined,
		'createdAt': json['createdAt'] ?? undefined,
	};
}
export function GetEmailEventResponseDataMailboxToJSON(value?: GetEmailEventResponseDataMailbox | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'provider': value.provider,
		'email': value.email,
		'label': value.label,
		'host': value.host,
		'port': value.port,
		'imapPreset': value.imapPreset,
		'storefrontId': value.storefrontId,
		'isActive': value.isActive,
		'paused': value.paused,
		'pausedAt': value.pausedAt,
		'watchedPlatforms': value.watchedPlatforms,
		'health': value.health,
		'healthMessage': value.healthMessage,
		'needsReconnect': value.needsReconnect,
		'push': value.push,
		'lastSyncedAt': value.lastSyncedAt,
		'lastScanAt': value.lastScanAt,
		'lastScanFound': value.lastScanFound,
		'lastErrorAt': value.lastErrorAt,
		'createdAt': value.createdAt,
	};
}
