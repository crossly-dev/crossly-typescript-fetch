export interface GetWorldPlaceLiveResponseDataStream {
	id: string;
	title: string;
	/** A direct HLS/MP4 URL a screen can play, or null (a provider embed). */
	playbackUrl?: string | null;
	coverImageUrl?: string | null;
}
export function GetWorldPlaceLiveResponseDataStreamFromJSON(json: any): GetWorldPlaceLiveResponseDataStream {
	return GetWorldPlaceLiveResponseDataStreamFromJSONTyped(json, false);
}
export function GetWorldPlaceLiveResponseDataStreamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceLiveResponseDataStream {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'playbackUrl': json['playbackUrl'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
	};
}
export function GetWorldPlaceLiveResponseDataStreamToJSON(value?: GetWorldPlaceLiveResponseDataStream | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'playbackUrl': value.playbackUrl,
		'coverImageUrl': value.coverImageUrl,
	};
}
