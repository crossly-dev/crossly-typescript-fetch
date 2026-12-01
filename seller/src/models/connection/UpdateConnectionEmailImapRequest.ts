import { exists } from '../../runtime.ts';
import { UpdateConnectionEmailImapRequestWatchedPlatformsItem, UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSON, UpdateConnectionEmailImapRequestWatchedPlatformsItemToJSON } from './UpdateConnectionEmailImapRequestWatchedPlatformsItem.ts';
export interface UpdateConnectionEmailImapRequest {
	label?: string | null;
	watchedPlatforms?: Array<UpdateConnectionEmailImapRequestWatchedPlatformsItem> | null;
	isActive?: boolean;
	host?: string;
	port?: number;
	username?: string;
	password?: string;
	imapPreset?: string | null;
}
export function UpdateConnectionEmailImapRequestFromJSON(json: any): UpdateConnectionEmailImapRequest {
	return UpdateConnectionEmailImapRequestFromJSONTyped(json, false);
}
export function UpdateConnectionEmailImapRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionEmailImapRequest {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
		'watchedPlatforms': !exists(json, 'watchedPlatforms') ? undefined : (json['watchedPlatforms'] === null ? null : (json['watchedPlatforms'] as Array<any>).map(UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSON)),
		'isActive': json['isActive'] ?? undefined,
		'host': json['host'] ?? undefined,
		'port': json['port'] ?? undefined,
		'username': json['username'] ?? undefined,
		'password': json['password'] ?? undefined,
		'imapPreset': json['imapPreset'] ?? undefined,
	};
}
export function UpdateConnectionEmailImapRequestToJSON(value?: UpdateConnectionEmailImapRequest | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'watchedPlatforms': value.watchedPlatforms === undefined ? undefined : (value.watchedPlatforms === null ? null : (value.watchedPlatforms as Array<any>).map(UpdateConnectionEmailImapRequestWatchedPlatformsItemToJSON)),
		'isActive': value.isActive,
		'host': value.host,
		'port': value.port,
		'username': value.username,
		'password': value.password,
		'imapPreset': value.imapPreset,
	};
}
