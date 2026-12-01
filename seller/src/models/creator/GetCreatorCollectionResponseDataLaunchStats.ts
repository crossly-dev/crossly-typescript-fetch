import { GetCreatorCollectionResponseDataLaunchStatsProceeds, GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSON, GetCreatorCollectionResponseDataLaunchStatsProceedsToJSON } from './GetCreatorCollectionResponseDataLaunchStatsProceeds.ts';
import { GetCreatorCollectionResponseDataLaunchStatsRecentMints, GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON, GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON } from './GetCreatorCollectionResponseDataLaunchStatsRecentMints.ts';
import { GetCreatorCollectionResponseDataLaunchStatsTimeline, GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSON, GetCreatorCollectionResponseDataLaunchStatsTimelineToJSON } from './GetCreatorCollectionResponseDataLaunchStatsTimeline.ts';
export interface GetCreatorCollectionResponseDataLaunchStats {
	timeline: Array<GetCreatorCollectionResponseDataLaunchStatsTimeline>;
	proceeds: GetCreatorCollectionResponseDataLaunchStatsProceeds;
	progressPct: number;
	allowlistCount: number;
	artCount: number;
	airdropped: number;
	recentMints: Array<GetCreatorCollectionResponseDataLaunchStatsRecentMints>;
}
export function GetCreatorCollectionResponseDataLaunchStatsFromJSON(json: any): GetCreatorCollectionResponseDataLaunchStats {
	return GetCreatorCollectionResponseDataLaunchStatsFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataLaunchStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunchStats {
	if (json == null) return json;
	return {
		'timeline': ((json['timeline'] as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSON)),
		'proceeds': GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSON(json['proceeds']),
		'progressPct': json['progressPct'],
		'allowlistCount': json['allowlistCount'],
		'artCount': json['artCount'],
		'airdropped': json['airdropped'],
		'recentMints': ((json['recentMints'] as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON)),
	};
}
export function GetCreatorCollectionResponseDataLaunchStatsToJSON(value?: GetCreatorCollectionResponseDataLaunchStats | null): any {
	if (value == null) return value;
	return {
		'timeline': ((value.timeline as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsTimelineToJSON)),
		'proceeds': GetCreatorCollectionResponseDataLaunchStatsProceedsToJSON(value.proceeds),
		'progressPct': value.progressPct,
		'allowlistCount': value.allowlistCount,
		'artCount': value.artCount,
		'airdropped': value.airdropped,
		'recentMints': ((value.recentMints as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON)),
	};
}
