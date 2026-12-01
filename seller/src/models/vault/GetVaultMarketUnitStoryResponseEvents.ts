import { exists } from '../../runtime.ts';
import { GetVaultMarketUnitStoryResponseEventsChain, GetVaultMarketUnitStoryResponseEventsChainFromJSON, GetVaultMarketUnitStoryResponseEventsChainToJSON } from './GetVaultMarketUnitStoryResponseEventsChain.ts';
import { GetVaultMarketUnitStoryResponseEventsEvidence, GetVaultMarketUnitStoryResponseEventsEvidenceFromJSON, GetVaultMarketUnitStoryResponseEventsEvidenceToJSON } from './GetVaultMarketUnitStoryResponseEventsEvidence.ts';
import { GetVaultMarketUnitStoryResponseEventsFrom, GetVaultMarketUnitStoryResponseEventsFromFromJSON, GetVaultMarketUnitStoryResponseEventsFromToJSON } from './GetVaultMarketUnitStoryResponseEventsFrom.ts';
export interface GetVaultMarketUnitStoryResponseEvents {
	/** Stable across reads: `<kind>:<source row id>`. */
	id: string;
	at: string;
	kind: GetVaultMarketUnitStoryResponseEventsKindEnum;
	group: GetVaultMarketUnitStoryResponseEventsGroupEnum;
	title: string;
	detail?: string | null;
	/** A sale's price (cents). Only sales carry one. */
	priceCents?: number | null;
	from?: GetVaultMarketUnitStoryResponseEventsFrom | null;
	to?: GetVaultMarketUnitStoryResponseEventsFrom | null;
	chain?: GetVaultMarketUnitStoryResponseEventsChain | null;
	evidence?: GetVaultMarketUnitStoryResponseEventsEvidence | null;
	/** A page about this event, for the holder only (their loan, their token). */
	href?: string | null;
}
export enum GetVaultMarketUnitStoryResponseEventsKindEnum {
	Sale = 'sale',
	Receipt = 'receipt',
	Received = 'received',
	Evidence = 'evidence',
	Released = 'released',
	Graded = 'graded',
	Transfer = 'transfer',
	Pledged = 'pledged',
	Lent = 'lent',
	Foreclosed = 'foreclosed',
	Recalled = 'recalled',
	SentIn = 'sent_in',
	VaultedFromGrading = 'vaulted_from_grading',
	BoughtIn = 'bought_in',
	GradingSent = 'grading_sent',
	GradingReturned = 'grading_returned',
	LoanReturned = 'loan_returned',
	HallOnShow = 'hall_on_show',
	HallEnded = 'hall_ended',
	TokenExported = 'token_exported',
	TokenRedeemed = 'token_redeemed',
	ShippedOut = 'shipped_out'
}/**
*/
export enum GetVaultMarketUnitStoryResponseEventsGroupEnum {
	Token = 'token',
	Grade = 'grade',
	Receipt = 'receipt',
	Owner = 'owner',
	Hall = 'hall',
	Intake = 'intake',
	Custody = 'custody',
	Loan = 'loan'
}
export function GetVaultMarketUnitStoryResponseEventsFromJSON(json: any): GetVaultMarketUnitStoryResponseEvents {
	return GetVaultMarketUnitStoryResponseEventsFromJSONTyped(json, false);
}
export function GetVaultMarketUnitStoryResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseEvents {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
		'kind': json['kind'],
		'group': json['group'],
		'title': json['title'],
		'detail': json['detail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'from': !exists(json, 'from') ? undefined : GetVaultMarketUnitStoryResponseEventsFromFromJSON(json['from']),
		'to': !exists(json, 'to') ? undefined : GetVaultMarketUnitStoryResponseEventsFromFromJSON(json['to']),
		'chain': !exists(json, 'chain') ? undefined : GetVaultMarketUnitStoryResponseEventsChainFromJSON(json['chain']),
		'evidence': !exists(json, 'evidence') ? undefined : GetVaultMarketUnitStoryResponseEventsEvidenceFromJSON(json['evidence']),
		'href': json['href'] ?? undefined,
	};
}
export function GetVaultMarketUnitStoryResponseEventsToJSON(value?: GetVaultMarketUnitStoryResponseEvents | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
		'kind': value.kind,
		'group': value.group,
		'title': value.title,
		'detail': value.detail,
		'priceCents': value.priceCents,
		'from': GetVaultMarketUnitStoryResponseEventsFromToJSON(value.from),
		'to': GetVaultMarketUnitStoryResponseEventsFromToJSON(value.to),
		'chain': GetVaultMarketUnitStoryResponseEventsChainToJSON(value.chain),
		'evidence': GetVaultMarketUnitStoryResponseEventsEvidenceToJSON(value.evidence),
		'href': value.href,
	};
}
