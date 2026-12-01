import { exists } from '../../runtime.ts';
import { GetVaultMarketShareSeryResponseBuyoutsMyVote, GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON, GetVaultMarketShareSeryResponseBuyoutsMyVoteToJSON } from './GetVaultMarketShareSeryResponseBuyoutsMyVote.ts';
export interface GetVaultMarketShareSeryResponseBuyouts {
	myVote?: GetVaultMarketShareSeryResponseBuyoutsMyVote | null;
	id: string;
	seriesId: string;
	kind: GetVaultMarketShareSeryResponseBuyoutsKindEnum;
	offerCents: number;
	markCents?: number | null;
	status: string;
	mine: boolean;
	totalShares: number;
	yesShares: number;
	noShares: number;
	opensAt?: string | null;
	closesAt?: string | null;
	fundBy?: string | null;
	decidedAt?: string | null;
	decision?: string | null;
	createdAt: string;
}
export enum GetVaultMarketShareSeryResponseBuyoutsKindEnum {
	Offer = 'offer',
	Reserve = 'reserve'
}
export function GetVaultMarketShareSeryResponseBuyoutsFromJSON(json: any): GetVaultMarketShareSeryResponseBuyouts {
	return GetVaultMarketShareSeryResponseBuyoutsFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseBuyoutsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseBuyouts {
	if (json == null) return json;
	return {
		'myVote': !exists(json, 'myVote') ? undefined : GetVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json['myVote']),
		'id': json['id'],
		'seriesId': json['seriesId'],
		'kind': json['kind'],
		'offerCents': json['offerCents'],
		'markCents': json['markCents'] ?? undefined,
		'status': json['status'],
		'mine': json['mine'],
		'totalShares': json['totalShares'],
		'yesShares': json['yesShares'],
		'noShares': json['noShares'],
		'opensAt': json['opensAt'] ?? undefined,
		'closesAt': json['closesAt'] ?? undefined,
		'fundBy': json['fundBy'] ?? undefined,
		'decidedAt': json['decidedAt'] ?? undefined,
		'decision': json['decision'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketShareSeryResponseBuyoutsToJSON(value?: GetVaultMarketShareSeryResponseBuyouts | null): any {
	if (value == null) return value;
	return {
		'myVote': GetVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value.myVote),
		'id': value.id,
		'seriesId': value.seriesId,
		'kind': value.kind,
		'offerCents': value.offerCents,
		'markCents': value.markCents,
		'status': value.status,
		'mine': value.mine,
		'totalShares': value.totalShares,
		'yesShares': value.yesShares,
		'noShares': value.noShares,
		'opensAt': value.opensAt,
		'closesAt': value.closesAt,
		'fundBy': value.fundBy,
		'decidedAt': value.decidedAt,
		'decision': value.decision,
		'createdAt': value.createdAt,
	};
}
