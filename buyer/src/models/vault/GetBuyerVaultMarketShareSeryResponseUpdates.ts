export interface GetBuyerVaultMarketShareSeryResponseUpdates {
	id: string;
	kind: string;
	kindText: string;
	title: string;
	body: string;
	mediaUrl?: string | null;
	holdersOnly: boolean;
	publishedAt: string;
}
export function GetBuyerVaultMarketShareSeryResponseUpdatesFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseUpdates {
	return GetBuyerVaultMarketShareSeryResponseUpdatesFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponseUpdatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseUpdates {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'kindText': json['kindText'],
		'title': json['title'],
		'body': json['body'],
		'mediaUrl': json['mediaUrl'] ?? undefined,
		'holdersOnly': json['holdersOnly'],
		'publishedAt': json['publishedAt'],
	};
}
export function GetBuyerVaultMarketShareSeryResponseUpdatesToJSON(value?: GetBuyerVaultMarketShareSeryResponseUpdates | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'kindText': value.kindText,
		'title': value.title,
		'body': value.body,
		'mediaUrl': value.mediaUrl,
		'holdersOnly': value.holdersOnly,
		'publishedAt': value.publishedAt,
	};
}
