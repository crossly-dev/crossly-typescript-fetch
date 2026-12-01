import { exists } from '../../runtime.ts';
import { CreateConnectionEmailImapRequestWatchedPlatformsItem, CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSON, CreateConnectionEmailImapRequestWatchedPlatformsItemToJSON } from './CreateConnectionEmailImapRequestWatchedPlatformsItem.ts';
export interface CreateConnectionEmailImapRequest {
	host: string;
	port?: number;
	username: string;
	password: string;
	preset?: string | null;
	label?: string | null;
	watchedPlatforms?: Array<CreateConnectionEmailImapRequestWatchedPlatformsItem> | null;
}
export function CreateConnectionEmailImapRequestFromJSON(json: any): CreateConnectionEmailImapRequest {
	return CreateConnectionEmailImapRequestFromJSONTyped(json, false);
}
export function CreateConnectionEmailImapRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapRequest {
	if (json == null) return json;
	return {
		'host': json['host'],
		'port': json['port'] ?? undefined,
		'username': json['username'],
		'password': json['password'],
		'preset': json['preset'] ?? undefined,
		'label': json['label'] ?? undefined,
		'watchedPlatforms': !exists(json, 'watchedPlatforms') ? undefined : (json['watchedPlatforms'] === null ? null : (json['watchedPlatforms'] as Array<any>).map(CreateConnectionEmailImapRequestWatchedPlatformsItemFromJSON)),
	};
}
export function CreateConnectionEmailImapRequestToJSON(value?: CreateConnectionEmailImapRequest | null): any {
	if (value == null) return value;
	return {
		'host': value.host,
		'port': value.port,
		'username': value.username,
		'password': value.password,
		'preset': value.preset,
		'label': value.label,
		'watchedPlatforms': value.watchedPlatforms === undefined ? undefined : (value.watchedPlatforms === null ? null : (value.watchedPlatforms as Array<any>).map(CreateConnectionEmailImapRequestWatchedPlatformsItemToJSON)),
	};
}
