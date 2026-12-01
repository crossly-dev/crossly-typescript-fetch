export interface ListLiveStreamVaultFulfilmentItem {
	orderId: string;
	depositId: string;
	title?: string | null;
	state: ListLiveStreamVaultFulfilmentItemStateEnum;
	trackingCode?: string | null;
	soldAt?: string | null;
	shippedAt?: string | null;
}
export enum ListLiveStreamVaultFulfilmentItemStateEnum {
	Shipped = 'shipped',
	VaultShips = 'vault_ships',
	AwaitingPayment = 'awaiting_payment'
}
export function ListLiveStreamVaultFulfilmentItemFromJSON(json: any): ListLiveStreamVaultFulfilmentItem {
	return ListLiveStreamVaultFulfilmentItemFromJSONTyped(json, false);
}
export function ListLiveStreamVaultFulfilmentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamVaultFulfilmentItem {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'depositId': json['depositId'],
		'title': json['title'] ?? undefined,
		'state': json['state'],
		'trackingCode': json['trackingCode'] ?? undefined,
		'soldAt': json['soldAt'] ?? undefined,
		'shippedAt': json['shippedAt'] ?? undefined,
	};
}
export function ListLiveStreamVaultFulfilmentItemToJSON(value?: ListLiveStreamVaultFulfilmentItem | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'depositId': value.depositId,
		'title': value.title,
		'state': value.state,
		'trackingCode': value.trackingCode,
		'soldAt': value.soldAt,
		'shippedAt': value.shippedAt,
	};
}
