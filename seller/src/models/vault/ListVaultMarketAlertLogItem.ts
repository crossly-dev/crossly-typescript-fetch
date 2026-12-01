export interface ListVaultMarketAlertLogItem {
	id: string;
	kind: ListVaultMarketAlertLogItemKindEnum;
	label: string;
	title: string;
	body?: string | null;
	href?: string | null;
	sent: Array<string>;
	held: Array<string>;
	emailState?: string | null;
	createdAt: string;
}
export enum ListVaultMarketAlertLogItemKindEnum {
	Fill = 'fill',
	Account = 'account',
	Price = 'price',
	Follow = 'follow',
	Auction = 'auction',
	Prediction = 'prediction',
	OptionExpiry = 'option_expiry',
	MarginCall = 'margin_call',
	Adl = 'adl',
	P2pLoan = 'p2p_loan',
	MarketOpen = 'market_open',
	ReceiptToken = 'receipt_token',
	SetGoal = 'set_goal',
	ShareOffering = 'share_offering',
	ShareVote = 'share_vote',
	OptionSettlement = 'option_settlement',
	PredictionOdds = 'prediction_odds'
}
export function ListVaultMarketAlertLogItemFromJSON(json: any): ListVaultMarketAlertLogItem {
	return ListVaultMarketAlertLogItemFromJSONTyped(json, false);
}
export function ListVaultMarketAlertLogItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAlertLogItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'label': json['label'],
		'title': json['title'],
		'body': json['body'] ?? undefined,
		'href': json['href'] ?? undefined,
		'sent': json['sent'],
		'held': json['held'],
		'emailState': json['emailState'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketAlertLogItemToJSON(value?: ListVaultMarketAlertLogItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'label': value.label,
		'title': value.title,
		'body': value.body,
		'href': value.href,
		'sent': value.sent,
		'held': value.held,
		'emailState': value.emailState,
		'createdAt': value.createdAt,
	};
}
