import { exists } from '../../runtime.ts';
export interface GetDesignToolResponseData {
	connected: boolean;
	accountLabel?: string | null;
	/** Canva: signed in (has a refresh token), not just the app saved. */
	ready?: boolean | null;
	id?: string | null;
	connectedAt?: Date | null;
	lastUsedAt?: Date | null;
	storefrontId?: string | null;
	tool: GetDesignToolResponseDataToolEnum;
}
export enum GetDesignToolResponseDataToolEnum {
	Figma = 'figma',
	Canva = 'canva'
}
export function GetDesignToolResponseDataFromJSON(json: any): GetDesignToolResponseData {
	return GetDesignToolResponseDataFromJSONTyped(json, false);
}
export function GetDesignToolResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDesignToolResponseData {
	if (json == null) return json;
	return {
		'connected': json['connected'],
		'accountLabel': json['accountLabel'] ?? undefined,
		'ready': json['ready'] ?? undefined,
		'id': json['id'] ?? undefined,
		'connectedAt': !exists(json, 'connectedAt') ? undefined : (json['connectedAt'] === null ? null : new Date(json['connectedAt'])),
		'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
		'storefrontId': json['storefrontId'] ?? undefined,
		'tool': json['tool'],
	};
}
export function GetDesignToolResponseDataToJSON(value?: GetDesignToolResponseData | null): any {
	if (value == null) return value;
	return {
		'connected': value.connected,
		'accountLabel': value.accountLabel,
		'ready': value.ready,
		'id': value.id,
		'connectedAt': value.connectedAt === undefined ? undefined : (value.connectedAt === null ? null : value.connectedAt.toISOString()),
		'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
		'storefrontId': value.storefrontId,
		'tool': value.tool,
	};
}
