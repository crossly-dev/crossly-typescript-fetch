import { exists } from '../../runtime.ts';
import { GetWorldGameByGameResponseDataArtTrailer, GetWorldGameByGameResponseDataArtTrailerFromJSON, GetWorldGameByGameResponseDataArtTrailerToJSON } from './GetWorldGameByGameResponseDataArtTrailer.ts';
/** The game's art by role (1176; */
export interface GetWorldGameByGameResponseDataArt {
	icon?: string | null;
	thumbnail?: string | null;
	trailer?: GetWorldGameByGameResponseDataArtTrailer | null;
}
export function GetWorldGameByGameResponseDataArtFromJSON(json: any): GetWorldGameByGameResponseDataArt {
	return GetWorldGameByGameResponseDataArtFromJSONTyped(json, false);
}
export function GetWorldGameByGameResponseDataArtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataArt {
	if (json == null) return json;
	return {
		'icon': json['icon'] ?? undefined,
		'thumbnail': json['thumbnail'] ?? undefined,
		'trailer': !exists(json, 'trailer') ? undefined : GetWorldGameByGameResponseDataArtTrailerFromJSON(json['trailer']),
	};
}
export function GetWorldGameByGameResponseDataArtToJSON(value?: GetWorldGameByGameResponseDataArt | null): any {
	if (value == null) return value;
	return {
		'icon': value.icon,
		'thumbnail': value.thumbnail,
		'trailer': GetWorldGameByGameResponseDataArtTrailerToJSON(value.trailer),
	};
}
