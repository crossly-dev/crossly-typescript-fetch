import { GetWholesaleOverviewResponseDataCounts, GetWholesaleOverviewResponseDataCountsFromJSON, GetWholesaleOverviewResponseDataCountsToJSON } from './GetWholesaleOverviewResponseDataCounts.ts';
import { GetWholesaleOverviewResponseDataKpis, GetWholesaleOverviewResponseDataKpisFromJSON, GetWholesaleOverviewResponseDataKpisToJSON } from './GetWholesaleOverviewResponseDataKpis.ts';
import { GetWholesaleOverviewResponseDataProfile, GetWholesaleOverviewResponseDataProfileFromJSON, GetWholesaleOverviewResponseDataProfileToJSON } from './GetWholesaleOverviewResponseDataProfile.ts';
import { ListWholesaleSetupStepsItem, ListWholesaleSetupStepsItemFromJSON, ListWholesaleSetupStepsItemToJSON } from './ListWholesaleSetupStepsItem.ts';
export interface GetWholesaleOverviewResponseData {
	profile: GetWholesaleOverviewResponseDataProfile;
	kpis: GetWholesaleOverviewResponseDataKpis;
	checklist: Array<ListWholesaleSetupStepsItem>;
	counts: GetWholesaleOverviewResponseDataCounts;
	previewPath?: string | null;
	sellerUsername: string;
}
export function GetWholesaleOverviewResponseDataFromJSON(json: any): GetWholesaleOverviewResponseData {
	return GetWholesaleOverviewResponseDataFromJSONTyped(json, false);
}
export function GetWholesaleOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseData {
	if (json == null) return json;
	return {
		'profile': GetWholesaleOverviewResponseDataProfileFromJSON(json['profile']),
		'kpis': GetWholesaleOverviewResponseDataKpisFromJSON(json['kpis']),
		'checklist': ((json['checklist'] as Array<any>).map(ListWholesaleSetupStepsItemFromJSON)),
		'counts': GetWholesaleOverviewResponseDataCountsFromJSON(json['counts']),
		'previewPath': json['previewPath'] ?? undefined,
		'sellerUsername': json['sellerUsername'],
	};
}
export function GetWholesaleOverviewResponseDataToJSON(value?: GetWholesaleOverviewResponseData | null): any {
	if (value == null) return value;
	return {
		'profile': GetWholesaleOverviewResponseDataProfileToJSON(value.profile),
		'kpis': GetWholesaleOverviewResponseDataKpisToJSON(value.kpis),
		'checklist': ((value.checklist as Array<any>).map(ListWholesaleSetupStepsItemToJSON)),
		'counts': GetWholesaleOverviewResponseDataCountsToJSON(value.counts),
		'previewPath': value.previewPath,
		'sellerUsername': value.sellerUsername,
	};
}
