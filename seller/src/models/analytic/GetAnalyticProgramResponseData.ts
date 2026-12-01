import { exists } from '../../runtime.ts';
import { CreateListingTagRenameRequest, CreateListingTagRenameRequestFromJSON, CreateListingTagRenameRequestToJSON } from '../listing/CreateListingTagRenameRequest.ts';
import { GetAnalyticProgramResponseDataBreakdown, GetAnalyticProgramResponseDataBreakdownFromJSON, GetAnalyticProgramResponseDataBreakdownToJSON } from './GetAnalyticProgramResponseDataBreakdown.ts';
import { GetAnalyticProgramResponseDataDimension, GetAnalyticProgramResponseDataDimensionFromJSON, GetAnalyticProgramResponseDataDimensionToJSON } from './GetAnalyticProgramResponseDataDimension.ts';
import { GetAnalyticProgramResponseDataKpis, GetAnalyticProgramResponseDataKpisFromJSON, GetAnalyticProgramResponseDataKpisToJSON } from './GetAnalyticProgramResponseDataKpis.ts';
import { GetAnalyticProgramResponseDataMoreBreakdowns, GetAnalyticProgramResponseDataMoreBreakdownsFromJSON, GetAnalyticProgramResponseDataMoreBreakdownsToJSON } from './GetAnalyticProgramResponseDataMoreBreakdowns.ts';
import { GetAnalyticProgramResponseDataTrend, GetAnalyticProgramResponseDataTrendFromJSON, GetAnalyticProgramResponseDataTrendToJSON } from './GetAnalyticProgramResponseDataTrend.ts';
export interface GetAnalyticProgramResponseData {
	program: GetAnalyticProgramResponseDataProgramEnum;
	label: string;
	range: CreateListingTagRenameRequest;
	kpis: Array<GetAnalyticProgramResponseDataKpis>;
	trend: GetAnalyticProgramResponseDataTrend;
	breakdown: GetAnalyticProgramResponseDataBreakdown;
	/** Further tables after the main one (Wholesale: aging, top catalogs, top items). Absent = none. */
	moreBreakdowns?: Array<GetAnalyticProgramResponseDataMoreBreakdowns> | null;
	/** Caveats a reader needs (a point-in-time figure, a window the source caps). */
	notes: Array<string>;
	dimension?: GetAnalyticProgramResponseDataDimension | null;
}
export enum GetAnalyticProgramResponseDataProgramEnum {
	Vault = 'vault',
	Rentals = 'rentals',
	Live = 'live',
	Worlds = 'worlds',
	Marketing = 'marketing',
	Wholesale = 'wholesale',
	Ads = 'ads',
	Funding = 'funding',
	Discounts = 'discounts',
	Branding = 'branding',
	Drops = 'drops',
	Events = 'events',
	Market = 'market',
	Team = 'team',
	Referrals = 'referrals',
	DeveloperApps = 'developer-apps'
}
export function GetAnalyticProgramResponseDataFromJSON(json: any): GetAnalyticProgramResponseData {
	return GetAnalyticProgramResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseData {
	if (json == null) return json;
	return {
		'program': json['program'],
		'label': json['label'],
		'range': CreateListingTagRenameRequestFromJSON(json['range']),
		'kpis': ((json['kpis'] as Array<any>).map(GetAnalyticProgramResponseDataKpisFromJSON)),
		'trend': GetAnalyticProgramResponseDataTrendFromJSON(json['trend']),
		'breakdown': GetAnalyticProgramResponseDataBreakdownFromJSON(json['breakdown']),
		'moreBreakdowns': !exists(json, 'moreBreakdowns') ? undefined : (json['moreBreakdowns'] === null ? null : (json['moreBreakdowns'] as Array<any>).map(GetAnalyticProgramResponseDataMoreBreakdownsFromJSON)),
		'notes': json['notes'],
		'dimension': !exists(json, 'dimension') ? undefined : GetAnalyticProgramResponseDataDimensionFromJSON(json['dimension']),
	};
}
export function GetAnalyticProgramResponseDataToJSON(value?: GetAnalyticProgramResponseData | null): any {
	if (value == null) return value;
	return {
		'program': value.program,
		'label': value.label,
		'range': CreateListingTagRenameRequestToJSON(value.range),
		'kpis': ((value.kpis as Array<any>).map(GetAnalyticProgramResponseDataKpisToJSON)),
		'trend': GetAnalyticProgramResponseDataTrendToJSON(value.trend),
		'breakdown': GetAnalyticProgramResponseDataBreakdownToJSON(value.breakdown),
		'moreBreakdowns': value.moreBreakdowns === undefined ? undefined : (value.moreBreakdowns === null ? null : (value.moreBreakdowns as Array<any>).map(GetAnalyticProgramResponseDataMoreBreakdownsToJSON)),
		'notes': value.notes,
		'dimension': GetAnalyticProgramResponseDataDimensionToJSON(value.dimension),
	};
}
