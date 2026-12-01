import { GetSellerShareTargetResponseDataMilestones, GetSellerShareTargetResponseDataMilestonesFromJSON, GetSellerShareTargetResponseDataMilestonesToJSON } from './GetSellerShareTargetResponseDataMilestones.ts';
import { GetSellerShareTargetResponseDataStats, GetSellerShareTargetResponseDataStatsFromJSON, GetSellerShareTargetResponseDataStatsToJSON } from './GetSellerShareTargetResponseDataStats.ts';
import { PageUrlImageUrl, PageUrlImageUrlFromJSON, PageUrlImageUrlToJSON } from '../common/PageUrlImageUrl.ts';
export interface GetSellerShareTargetResponseData {
	handle: string;
	profile: PageUrlImageUrl;
	stats: Array<GetSellerShareTargetResponseDataStats>;
	milestones: Array<GetSellerShareTargetResponseDataMilestones>;
}
export function GetSellerShareTargetResponseDataFromJSON(json: any): GetSellerShareTargetResponseData {
	return GetSellerShareTargetResponseDataFromJSONTyped(json, false);
}
export function GetSellerShareTargetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponseData {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'profile': PageUrlImageUrlFromJSON(json['profile']),
		'stats': ((json['stats'] as Array<any>).map(GetSellerShareTargetResponseDataStatsFromJSON)),
		'milestones': ((json['milestones'] as Array<any>).map(GetSellerShareTargetResponseDataMilestonesFromJSON)),
	};
}
export function GetSellerShareTargetResponseDataToJSON(value?: GetSellerShareTargetResponseData | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'profile': PageUrlImageUrlToJSON(value.profile),
		'stats': ((value.stats as Array<any>).map(GetSellerShareTargetResponseDataStatsToJSON)),
		'milestones': ((value.milestones as Array<any>).map(GetSellerShareTargetResponseDataMilestonesToJSON)),
	};
}
