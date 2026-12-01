export interface ListVaultMarketP2pOffersItem {
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
	id: string;
	bookKey?: string | null;
	vaultItemId?: string | null;
	kind: ListVaultMarketP2pOffersItemKindEnum;
	principalCents: number;
	aprBps: number;
	dailyInterestCents: number;
	maxLoans: number;
	loansTaken: number;
	loansLeft: number;
	status: string;
	closeReason?: string | null;
	note?: string | null;
	expiresAt?: string | null;
	createdAt: string;
	mine: boolean;
}
export enum ListVaultMarketP2pOffersItemKindEnum {
	Item = 'item',
	Unit = 'unit'
}
export function ListVaultMarketP2pOffersItemFromJSON(json: any): ListVaultMarketP2pOffersItem {
	return ListVaultMarketP2pOffersItemFromJSONTyped(json, false);
}
export function ListVaultMarketP2pOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketP2pOffersItem {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'id': json['id'],
		'bookKey': json['bookKey'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'kind': json['kind'],
		'principalCents': json['principalCents'],
		'aprBps': json['aprBps'],
		'dailyInterestCents': json['dailyInterestCents'],
		'maxLoans': json['maxLoans'],
		'loansTaken': json['loansTaken'],
		'loansLeft': json['loansLeft'],
		'status': json['status'],
		'closeReason': json['closeReason'] ?? undefined,
		'note': json['note'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'mine': json['mine'],
	};
}
export function ListVaultMarketP2pOffersItemToJSON(value?: ListVaultMarketP2pOffersItem | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
		'id': value.id,
		'bookKey': value.bookKey,
		'vaultItemId': value.vaultItemId,
		'kind': value.kind,
		'principalCents': value.principalCents,
		'aprBps': value.aprBps,
		'dailyInterestCents': value.dailyInterestCents,
		'maxLoans': value.maxLoans,
		'loansTaken': value.loansTaken,
		'loansLeft': value.loansLeft,
		'status': value.status,
		'closeReason': value.closeReason,
		'note': value.note,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
		'mine': value.mine,
	};
}
