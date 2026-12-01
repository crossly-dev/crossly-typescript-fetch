import { GetCreatorEarningReconcileResponseRails, GetCreatorEarningReconcileResponseRailsFromJSON, GetCreatorEarningReconcileResponseRailsToJSON } from './GetCreatorEarningReconcileResponseRails.ts';
export interface GetCreatorOverviewResponseEarnings {
	thisMonth: Array<GetCreatorEarningReconcileResponseRails>;
	lastMonth: Array<GetCreatorEarningReconcileResponseRails>;
	allTime: Array<GetCreatorEarningReconcileResponseRails>;
}
export function GetCreatorOverviewResponseEarningsFromJSON(json: any): GetCreatorOverviewResponseEarnings {
	return GetCreatorOverviewResponseEarningsFromJSONTyped(json, false);
}
export function GetCreatorOverviewResponseEarningsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseEarnings {
	if (json == null) return json;
	return {
		'thisMonth': ((json['thisMonth'] as Array<any>).map(GetCreatorEarningReconcileResponseRailsFromJSON)),
		'lastMonth': ((json['lastMonth'] as Array<any>).map(GetCreatorEarningReconcileResponseRailsFromJSON)),
		'allTime': ((json['allTime'] as Array<any>).map(GetCreatorEarningReconcileResponseRailsFromJSON)),
	};
}
export function GetCreatorOverviewResponseEarningsToJSON(value?: GetCreatorOverviewResponseEarnings | null): any {
	if (value == null) return value;
	return {
		'thisMonth': ((value.thisMonth as Array<any>).map(GetCreatorEarningReconcileResponseRailsToJSON)),
		'lastMonth': ((value.lastMonth as Array<any>).map(GetCreatorEarningReconcileResponseRailsToJSON)),
		'allTime': ((value.allTime as Array<any>).map(GetCreatorEarningReconcileResponseRailsToJSON)),
	};
}
