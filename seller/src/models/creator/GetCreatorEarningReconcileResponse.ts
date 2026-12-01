import { GetCreatorEarningReconcileResponseLines, GetCreatorEarningReconcileResponseLinesFromJSON, GetCreatorEarningReconcileResponseLinesToJSON } from './GetCreatorEarningReconcileResponseLines.ts';
import { GetCreatorEarningReconcileResponseRails, GetCreatorEarningReconcileResponseRailsFromJSON, GetCreatorEarningReconcileResponseRailsToJSON } from './GetCreatorEarningReconcileResponseRails.ts';
export interface GetCreatorEarningReconcileResponse {
	ok: boolean;
	checkedAt: string;
	rails: Array<GetCreatorEarningReconcileResponseRails>;
	lines: Array<GetCreatorEarningReconcileResponseLines>;
}
export function GetCreatorEarningReconcileResponseFromJSON(json: any): GetCreatorEarningReconcileResponse {
	return GetCreatorEarningReconcileResponseFromJSONTyped(json, false);
}
export function GetCreatorEarningReconcileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEarningReconcileResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'checkedAt': json['checkedAt'],
		'rails': ((json['rails'] as Array<any>).map(GetCreatorEarningReconcileResponseRailsFromJSON)),
		'lines': ((json['lines'] as Array<any>).map(GetCreatorEarningReconcileResponseLinesFromJSON)),
	};
}
export function GetCreatorEarningReconcileResponseToJSON(value?: GetCreatorEarningReconcileResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'checkedAt': value.checkedAt,
		'rails': ((value.rails as Array<any>).map(GetCreatorEarningReconcileResponseRailsToJSON)),
		'lines': ((value.lines as Array<any>).map(GetCreatorEarningReconcileResponseLinesToJSON)),
	};
}
