/** The plot's photo (plot-photo.ts); null for a street. */
export interface GetWorldMarketResponseDataPhoto {
	/** The stored image, or null when none was made yet. */
	url?: string | null;
	/** The key of what the plot looks like now. */
	buildKey: string;
	/** The stored image shows what is there now (its key is `buildKey`). */
	current: boolean;
	source?: GetWorldMarketResponseDataPhotoSourceEnum;
	at?: string | null;
}
export enum GetWorldMarketResponseDataPhotoSourceEnum {
	Capture = 'capture',
	Render = 'render'
}
export function GetWorldMarketResponseDataPhotoFromJSON(json: any): GetWorldMarketResponseDataPhoto {
	return GetWorldMarketResponseDataPhotoFromJSONTyped(json, false);
}
export function GetWorldMarketResponseDataPhotoFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataPhoto {
	if (json == null) return json;
	return {
		'url': json['url'] ?? undefined,
		'buildKey': json['buildKey'],
		'current': json['current'],
		'source': json['source'] ?? undefined,
		'at': json['at'] ?? undefined,
	};
}
export function GetWorldMarketResponseDataPhotoToJSON(value?: GetWorldMarketResponseDataPhoto | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'buildKey': value.buildKey,
		'current': value.current,
		'source': value.source,
		'at': value.at,
	};
}
