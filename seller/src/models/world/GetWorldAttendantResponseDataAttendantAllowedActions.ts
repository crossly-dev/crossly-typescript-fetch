import { GetWorldAttendantResponseDataAttendantAllowedActionsHolds, GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSON, GetWorldAttendantResponseDataAttendantAllowedActionsHoldsToJSON } from './GetWorldAttendantResponseDataAttendantAllowedActionsHolds.ts';
import { GetWorldAttendantResponseDataAttendantAllowedActionsOffers, GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSON, GetWorldAttendantResponseDataAttendantAllowedActionsOffersToJSON } from './GetWorldAttendantResponseDataAttendantAllowedActionsOffers.ts';
export interface GetWorldAttendantResponseDataAttendantAllowedActions {
	answer: boolean;
	offers: GetWorldAttendantResponseDataAttendantAllowedActionsOffers;
	holds: GetWorldAttendantResponseDataAttendantAllowedActionsHolds;
	handoff: boolean;
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsFromJSON(json: any): GetWorldAttendantResponseDataAttendantAllowedActions {
	return GetWorldAttendantResponseDataAttendantAllowedActionsFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAllowedActions {
	if (json == null) return json;
	return {
		'answer': json['answer'],
		'offers': GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSON(json['offers']),
		'holds': GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSON(json['holds']),
		'handoff': json['handoff'],
	};
}
export function GetWorldAttendantResponseDataAttendantAllowedActionsToJSON(value?: GetWorldAttendantResponseDataAttendantAllowedActions | null): any {
	if (value == null) return value;
	return {
		'answer': value.answer,
		'offers': GetWorldAttendantResponseDataAttendantAllowedActionsOffersToJSON(value.offers),
		'holds': GetWorldAttendantResponseDataAttendantAllowedActionsHoldsToJSON(value.holds),
		'handoff': value.handoff,
	};
}
