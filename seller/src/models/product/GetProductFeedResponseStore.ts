export interface GetProductFeedResponseStore {
	id?: string | null;
	name?: string | null;
	isDefault: boolean;
	domain?: string | null;
	url: string;
}
export function GetProductFeedResponseStoreFromJSON(json: any): GetProductFeedResponseStore {
	return GetProductFeedResponseStoreFromJSONTyped(json, false);
}
export function GetProductFeedResponseStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponseStore {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
		'isDefault': json['isDefault'],
		'domain': json['domain'] ?? undefined,
		'url': json['url'],
	};
}
export function GetProductFeedResponseStoreToJSON(value?: GetProductFeedResponseStore | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'isDefault': value.isDefault,
		'domain': value.domain,
		'url': value.url,
	};
}
