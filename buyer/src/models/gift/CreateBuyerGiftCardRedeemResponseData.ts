export interface CreateBuyerGiftCardRedeemResponseData {
	giftCardId: string;
	amountCents: number;
	rail: CreateBuyerGiftCardRedeemResponseDataRailEnum;
	baseUnits?: string | null;
	expiresAt: string;
}
export enum CreateBuyerGiftCardRedeemResponseDataRailEnum {
	Cbx = 'cbx',
	Bucks = 'bucks'
}
export function CreateBuyerGiftCardRedeemResponseDataFromJSON(json: any): CreateBuyerGiftCardRedeemResponseData {
	return CreateBuyerGiftCardRedeemResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerGiftCardRedeemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGiftCardRedeemResponseData {
	if (json == null) return json;
	return {
		'giftCardId': json['giftCardId'],
		'amountCents': json['amountCents'],
		'rail': json['rail'],
		'baseUnits': json['baseUnits'] ?? undefined,
		'expiresAt': json['expiresAt'],
	};
}
export function CreateBuyerGiftCardRedeemResponseDataToJSON(value?: CreateBuyerGiftCardRedeemResponseData | null): any {
	if (value == null) return value;
	return {
		'giftCardId': value.giftCardId,
		'amountCents': value.amountCents,
		'rail': value.rail,
		'baseUnits': value.baseUnits,
		'expiresAt': value.expiresAt,
	};
}
