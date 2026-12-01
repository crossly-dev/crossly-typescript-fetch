import { GetVariationGroupPublishPlanResponsePlans, GetVariationGroupPublishPlanResponsePlansFromJSON, GetVariationGroupPublishPlanResponsePlansToJSON } from './GetVariationGroupPublishPlanResponsePlans.ts';
export interface GetVariationGroupPublishPlanResponse {
	plans: Array<GetVariationGroupPublishPlanResponsePlans>;
	totalListings: number;
	memberCount: number;
	axisName: string;
}
export function GetVariationGroupPublishPlanResponseFromJSON(json: any): GetVariationGroupPublishPlanResponse {
	return GetVariationGroupPublishPlanResponseFromJSONTyped(json, false);
}
export function GetVariationGroupPublishPlanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVariationGroupPublishPlanResponse {
	if (json == null) return json;
	return {
		'plans': ((json['plans'] as Array<any>).map(GetVariationGroupPublishPlanResponsePlansFromJSON)),
		'totalListings': json['totalListings'],
		'memberCount': json['memberCount'],
		'axisName': json['axisName'],
	};
}
export function GetVariationGroupPublishPlanResponseToJSON(value?: GetVariationGroupPublishPlanResponse | null): any {
	if (value == null) return value;
	return {
		'plans': ((value.plans as Array<any>).map(GetVariationGroupPublishPlanResponsePlansToJSON)),
		'totalListings': value.totalListings,
		'memberCount': value.memberCount,
		'axisName': value.axisName,
	};
}
