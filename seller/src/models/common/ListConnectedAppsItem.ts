import { exists } from '../../runtime.ts';
export interface ListConnectedAppsItem {
	grantId: string;
	scopes: Array<string>;
	connectedAt: Date;
	lastUsedAt?: Date | null;
	appId: string;
	appName: string;
	appDescription?: string | null;
	homepageUrl?: string | null;
	developerName?: string | null;
	developerEmail: string;
	/** The share of take-home THIS install agreed to (frozen at consent), not the app's current terms. Null = free. */
	revShareBps?: number | null;
	/**
	 * Who publishes it (spec DV2 "by publisher"): the store that owns the app (drizzle/1320), else its developer's
	 * display name for an app still waiting for a store.
	 */
	publisherName?: string | null;
	/** "About this app" (spec DV2): the directory profile when it is listed, else these facts in a dialog. */
	tagline?: string | null;
	slug?: string | null;
	listed: boolean;
	verified: boolean;
	supportUrl?: string | null;
	privacyUrl?: string | null;
	termsUrl?: string | null;
}
export function ListConnectedAppsItemFromJSON(json: any): ListConnectedAppsItem {
	return ListConnectedAppsItemFromJSONTyped(json, false);
}
export function ListConnectedAppsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectedAppsItem {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
		'scopes': json['scopes'],
		'connectedAt': (new Date(json['connectedAt'])),
		'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : (json['lastUsedAt'] === null ? null : new Date(json['lastUsedAt'])),
		'appId': json['appId'],
		'appName': json['appName'],
		'appDescription': json['appDescription'] ?? undefined,
		'homepageUrl': json['homepageUrl'] ?? undefined,
		'developerName': json['developerName'] ?? undefined,
		'developerEmail': json['developerEmail'],
		'revShareBps': json['revShareBps'] ?? undefined,
		'publisherName': json['publisherName'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'listed': json['listed'],
		'verified': json['verified'],
		'supportUrl': json['supportUrl'] ?? undefined,
		'privacyUrl': json['privacyUrl'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
	};
}
export function ListConnectedAppsItemToJSON(value?: ListConnectedAppsItem | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'scopes': value.scopes,
		'connectedAt': (value.connectedAt.toISOString()),
		'lastUsedAt': value.lastUsedAt === undefined ? undefined : (value.lastUsedAt === null ? null : value.lastUsedAt.toISOString()),
		'appId': value.appId,
		'appName': value.appName,
		'appDescription': value.appDescription,
		'homepageUrl': value.homepageUrl,
		'developerName': value.developerName,
		'developerEmail': value.developerEmail,
		'revShareBps': value.revShareBps,
		'publisherName': value.publisherName,
		'tagline': value.tagline,
		'slug': value.slug,
		'listed': value.listed,
		'verified': value.verified,
		'supportUrl': value.supportUrl,
		'privacyUrl': value.privacyUrl,
		'termsUrl': value.termsUrl,
	};
}
