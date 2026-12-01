import { exists } from '../../runtime.ts';
import { CreateListingTagRenameRequest, CreateListingTagRenameRequestFromJSON, CreateListingTagRenameRequestToJSON } from '../listing/CreateListingTagRenameRequest.ts';
import { GetAnalyticDashboardResponseSellThroughCohortPrev, GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON, GetAnalyticDashboardResponseSellThroughCohortPrevToJSON } from './GetAnalyticDashboardResponseSellThroughCohortPrev.ts';
import { GetAnalyticOfferResponseDataKpisOffersDelta, GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON, GetAnalyticOfferResponseDataKpisOffersDeltaToJSON } from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';
export interface GetAnalyticDashboardResponseSellThroughCohort {
	window: CreateListingTagRenameRequest;
	maturityDays: number;
	rate?: number | null;
	sold: number;
	n: number;
	immature: number;
	prev?: GetAnalyticDashboardResponseSellThroughCohortPrev | null;
	delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}
export function GetAnalyticDashboardResponseSellThroughCohortFromJSON(json: any): GetAnalyticDashboardResponseSellThroughCohort {
	return GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped(json, false);
}
export function GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSellThroughCohort {
	if (json == null) return json;
	return {
		'window': CreateListingTagRenameRequestFromJSON(json['window']),
		'maturityDays': json['maturityDays'],
		'rate': json['rate'] ?? undefined,
		'sold': json['sold'],
		'n': json['n'],
		'immature': json['immature'],
		'prev': !exists(json, 'prev') ? undefined : GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON(json['prev']),
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
	};
}
export function GetAnalyticDashboardResponseSellThroughCohortToJSON(value?: GetAnalyticDashboardResponseSellThroughCohort | null): any {
	if (value == null) return value;
	return {
		'window': CreateListingTagRenameRequestToJSON(value.window),
		'maturityDays': value.maturityDays,
		'rate': value.rate,
		'sold': value.sold,
		'n': value.n,
		'immature': value.immature,
		'prev': GetAnalyticDashboardResponseSellThroughCohortPrevToJSON(value.prev),
		'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
	};
}
