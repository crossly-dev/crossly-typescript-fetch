export interface CreateOrderCancelRequestRespondRequest {
	decision: CreateOrderCancelRequestRespondRequestDecisionEnum;
	/** Decline: a CANCEL_REQUEST_DECLINE_REASONS value or your own words. Approve: a note kept with the answer. */
	reason?: string;
	/** Approve where Crossly cannot cancel on the marketplace: you approved it there; record it, send nothing. */
	recordOnly?: boolean;
}
export enum CreateOrderCancelRequestRespondRequestDecisionEnum {
	Decline = 'decline',
	Approve = 'approve'
}
export function CreateOrderCancelRequestRespondRequestFromJSON(json: any): CreateOrderCancelRequestRespondRequest {
	return CreateOrderCancelRequestRespondRequestFromJSONTyped(json, false);
}
export function CreateOrderCancelRequestRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelRequestRespondRequest {
	if (json == null) return json;
	return {
		'decision': json['decision'],
		'reason': json['reason'] ?? undefined,
		'recordOnly': json['recordOnly'] ?? undefined,
	};
}
export function CreateOrderCancelRequestRespondRequestToJSON(value?: CreateOrderCancelRequestRespondRequest | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
		'reason': value.reason,
		'recordOnly': value.recordOnly,
	};
}
