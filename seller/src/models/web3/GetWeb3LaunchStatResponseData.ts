import { GetCreatorCollectionResponseDataLaunchStatsProceeds, GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSON, GetCreatorCollectionResponseDataLaunchStatsProceedsToJSON } from '../creator/GetCreatorCollectionResponseDataLaunchStatsProceeds.ts';
import { GetCreatorCollectionResponseDataLaunchStatsRecentMints, GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON, GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON } from '../creator/GetCreatorCollectionResponseDataLaunchStatsRecentMints.ts';
import { GetCreatorCollectionResponseDataLaunchStatsTimeline, GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSON, GetCreatorCollectionResponseDataLaunchStatsTimelineToJSON } from '../creator/GetCreatorCollectionResponseDataLaunchStatsTimeline.ts';
import { GetWeb3LaunchStatResponseDataLaunch, GetWeb3LaunchStatResponseDataLaunchFromJSON, GetWeb3LaunchStatResponseDataLaunchToJSON } from './GetWeb3LaunchStatResponseDataLaunch.ts';
export interface GetWeb3LaunchStatResponseData {
	launch: GetWeb3LaunchStatResponseDataLaunch;
	timeline: Array<GetCreatorCollectionResponseDataLaunchStatsTimeline>;
	proceeds: GetCreatorCollectionResponseDataLaunchStatsProceeds;
	progressPct: number;
	allowlistCount: number;
	artCount: number;
	airdropped: number;
	recentMints: Array<GetCreatorCollectionResponseDataLaunchStatsRecentMints>;
}
export function GetWeb3LaunchStatResponseDataFromJSON(json: any): GetWeb3LaunchStatResponseData {
	return GetWeb3LaunchStatResponseDataFromJSONTyped(json, false);
}
export function GetWeb3LaunchStatResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchStatResponseData {
	if (json == null) return json;
	return {
		'launch': GetWeb3LaunchStatResponseDataLaunchFromJSON(json['launch']),
		'timeline': ((json['timeline'] as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsTimelineFromJSON)),
		'proceeds': GetCreatorCollectionResponseDataLaunchStatsProceedsFromJSON(json['proceeds']),
		'progressPct': json['progressPct'],
		'allowlistCount': json['allowlistCount'],
		'artCount': json['artCount'],
		'airdropped': json['airdropped'],
		'recentMints': ((json['recentMints'] as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON)),
	};
}
export function GetWeb3LaunchStatResponseDataToJSON(value?: GetWeb3LaunchStatResponseData | null): any {
	if (value == null) return value;
	return {
		'launch': GetWeb3LaunchStatResponseDataLaunchToJSON(value.launch),
		'timeline': ((value.timeline as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsTimelineToJSON)),
		'proceeds': GetCreatorCollectionResponseDataLaunchStatsProceedsToJSON(value.proceeds),
		'progressPct': value.progressPct,
		'allowlistCount': value.allowlistCount,
		'artCount': value.artCount,
		'airdropped': value.airdropped,
		'recentMints': ((value.recentMints as Array<any>).map(GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON)),
	};
}
