/** V24: send it as a gift — the recipient is emailed a teaser (no price) and it is revealed on delivery. */
export interface CreateBuyerCheckoutRequestGift {
	recipientName: string;
	recipientEmail: string;
	message?: string;
	teaserAt?: string;
	senderName?: string;
}
export function CreateBuyerCheckoutRequestGiftFromJSON(json: any): CreateBuyerCheckoutRequestGift {
	return CreateBuyerCheckoutRequestGiftFromJSONTyped(json, false);
}
export function CreateBuyerCheckoutRequestGiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequestGift {
	if (json == null) return json;
	return {
		'recipientName': json['recipientName'],
		'recipientEmail': json['recipientEmail'],
		'message': json['message'] ?? undefined,
		'teaserAt': json['teaserAt'] ?? undefined,
		'senderName': json['senderName'] ?? undefined,
	};
}
export function CreateBuyerCheckoutRequestGiftToJSON(value?: CreateBuyerCheckoutRequestGift | null): any {
	if (value == null) return value;
	return {
		'recipientName': value.recipientName,
		'recipientEmail': value.recipientEmail,
		'message': value.message,
		'teaserAt': value.teaserAt,
		'senderName': value.senderName,
	};
}
