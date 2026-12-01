import { exists } from '../../runtime.ts';
import { ListActionLogItemDetailChanges, ListActionLogItemDetailChangesFromJSON, ListActionLogItemDetailChangesToJSON } from './ListActionLogItemDetailChanges.ts';
import { ListActionLogItemDetailInitiatedBy, ListActionLogItemDetailInitiatedByFromJSON, ListActionLogItemDetailInitiatedByToJSON } from './ListActionLogItemDetailInitiatedBy.ts';
import { ListActionLogItemDetailSubject, ListActionLogItemDetailSubjectFromJSON, ListActionLogItemDetailSubjectToJSON } from './ListActionLogItemDetailSubject.ts';
/** The typed per-action detail (ActivityDetailV1), native fields mapped back in. Null on events written before it. */
export interface ListActionLogItemDetail {
	detailV: number;
	subject?: ListActionLogItemDetailSubject | null;
	initiatedBy?: ListActionLogItemDetailInitiatedBy | null;
	/** The bulk job / rule run event this one is part of (D10). */
	parentEventId?: string | null;
	visibility?: ListActionLogItemDetailVisibilityEnum;
	/** Old → new values (≤ 20 in detail; Watchtower allows 50). */
	changes?: Array<ListActionLogItemDetailChanges> | null;
	/** Currency for money-like change values (price, cost) and bare-number money fields. Default USD. */
	currency?: string | null;
}
export enum ListActionLogItemDetailVisibilityEnum {
	Seller = 'seller',
	Internal = 'internal'
}
export function ListActionLogItemDetailFromJSON(json: any): ListActionLogItemDetail {
	return ListActionLogItemDetailFromJSONTyped(json, false);
}
export function ListActionLogItemDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetail {
	if (json == null) return json;
	return {
		'detailV': json['detail_v'],
		'subject': !exists(json, 'subject') ? undefined : ListActionLogItemDetailSubjectFromJSON(json['subject']),
		'initiatedBy': !exists(json, 'initiatedBy') ? undefined : ListActionLogItemDetailInitiatedByFromJSON(json['initiatedBy']),
		'parentEventId': json['parentEventId'] ?? undefined,
		'visibility': json['visibility'] ?? undefined,
		'changes': !exists(json, 'changes') ? undefined : (json['changes'] === null ? null : (json['changes'] as Array<any>).map(ListActionLogItemDetailChangesFromJSON)),
		'currency': json['currency'] ?? undefined,
	};
}
export function ListActionLogItemDetailToJSON(value?: ListActionLogItemDetail | null): any {
	if (value == null) return value;
	return {
		'detail_v': value.detailV,
		'subject': ListActionLogItemDetailSubjectToJSON(value.subject),
		'initiatedBy': ListActionLogItemDetailInitiatedByToJSON(value.initiatedBy),
		'parentEventId': value.parentEventId,
		'visibility': value.visibility,
		'changes': value.changes === undefined ? undefined : (value.changes === null ? null : (value.changes as Array<any>).map(ListActionLogItemDetailChangesToJSON)),
		'currency': value.currency,
	};
}
