import { exists } from '../../runtime.ts';
import { GetMainStageResponseStreamLot, GetMainStageResponseStreamLotFromJSON, GetMainStageResponseStreamLotToJSON } from './GetMainStageResponseStreamLot.ts';
/** The live event's screen: a lineup host's stream while they are on air. */
export interface GetMainStageResponseStream {
	id: string;
	title: string;
	playbackUrl?: string | null;
	coverImageUrl?: string | null;
	host?: string | null;
	lot?: GetMainStageResponseStreamLot | null;
}
export function GetMainStageResponseStreamFromJSON(json: any): GetMainStageResponseStream {
	return GetMainStageResponseStreamFromJSONTyped(json, false);
}
export function GetMainStageResponseStreamFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseStream {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'playbackUrl': json['playbackUrl'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'host': json['host'] ?? undefined,
		'lot': !exists(json, 'lot') ? undefined : GetMainStageResponseStreamLotFromJSON(json['lot']),
	};
}
export function GetMainStageResponseStreamToJSON(value?: GetMainStageResponseStream | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'playbackUrl': value.playbackUrl,
		'coverImageUrl': value.coverImageUrl,
		'host': value.host,
		'lot': GetMainStageResponseStreamLotToJSON(value.lot),
	};
}
