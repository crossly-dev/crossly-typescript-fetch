export interface CreateWholesaleRequestDecideRequest {
	decision: CreateWholesaleRequestDecideRequestDecisionEnum;
	declineReason?: string;
	/** Approve straight into a customer group (its rate applies at once). */
	groupId?: string;
	/** Approve into more of the seller's catalogs than the one asked for (each must be the seller's own). */
	catalogIds?: Array<string>;
}
export enum CreateWholesaleRequestDecideRequestDecisionEnum {
	Decline = 'decline',
	Approve = 'approve'
}
export function CreateWholesaleRequestDecideRequestFromJSON(json: any): CreateWholesaleRequestDecideRequest {
	return CreateWholesaleRequestDecideRequestFromJSONTyped(json, false);
}
export function CreateWholesaleRequestDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideRequest {
	if (json == null) return json;
	return {
		'decision': json['decision'],
		'declineReason': json['declineReason'] ?? undefined,
		'groupId': json['groupId'] ?? undefined,
		'catalogIds': json['catalogIds'] ?? undefined,
	};
}
export function CreateWholesaleRequestDecideRequestToJSON(value?: CreateWholesaleRequestDecideRequest | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
		'declineReason': value.declineReason,
		'groupId': value.groupId,
		'catalogIds': value.catalogIds,
	};
}
