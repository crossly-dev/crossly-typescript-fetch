export interface CreateBuyerLoyaltyRewardRedeemResponseData {
	grantId: string;
	rewardId: string;
	pointsCost: number;
	perkType: string;
	status: string;
	code?: string | null;
	balance: number;
	existing: boolean;
}
export function CreateBuyerLoyaltyRewardRedeemResponseDataFromJSON(json: any): CreateBuyerLoyaltyRewardRedeemResponseData {
	return CreateBuyerLoyaltyRewardRedeemResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerLoyaltyRewardRedeemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLoyaltyRewardRedeemResponseData {
	if (json == null) return json;
	return {
		'grantId': json['grantId'],
		'rewardId': json['rewardId'],
		'pointsCost': json['pointsCost'],
		'perkType': json['perkType'],
		'status': json['status'],
		'code': json['code'] ?? undefined,
		'balance': json['balance'],
		'existing': json['existing'],
	};
}
export function CreateBuyerLoyaltyRewardRedeemResponseDataToJSON(value?: CreateBuyerLoyaltyRewardRedeemResponseData | null): any {
	if (value == null) return value;
	return {
		'grantId': value.grantId,
		'rewardId': value.rewardId,
		'pointsCost': value.pointsCost,
		'perkType': value.perkType,
		'status': value.status,
		'code': value.code,
		'balance': value.balance,
		'existing': value.existing,
	};
}
