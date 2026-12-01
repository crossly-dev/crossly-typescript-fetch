export interface GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
	share?: number | null;
	relist?: number | null;
	bump?: number | null;
	priceChange?: number | null;
	offerSent?: number | null;
	offerAccepted?: number | null;
	offerCountered?: number | null;
	crosspost?: number | null;
	boost?: number | null;
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
	return GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSONTyped(json, false);
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction {
	if (json == null) return json;
	return {
		'share': json['share'] ?? undefined,
		'relist': json['relist'] ?? undefined,
		'bump': json['bump'] ?? undefined,
		'priceChange': json['price_change'] ?? undefined,
		'offerSent': json['offer_sent'] ?? undefined,
		'offerAccepted': json['offer_accepted'] ?? undefined,
		'offerCountered': json['offer_countered'] ?? undefined,
		'crosspost': json['crosspost'] ?? undefined,
		'boost': json['boost'] ?? undefined,
	};
}
export function GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction | null): any {
	if (value == null) return value;
	return {
		'share': value.share,
		'relist': value.relist,
		'bump': value.bump,
		'price_change': value.priceChange,
		'offer_sent': value.offerSent,
		'offer_accepted': value.offerAccepted,
		'offer_countered': value.offerCountered,
		'crosspost': value.crosspost,
		'boost': value.boost,
	};
}
