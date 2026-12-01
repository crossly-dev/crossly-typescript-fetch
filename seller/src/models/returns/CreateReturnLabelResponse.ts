export interface CreateReturnLabelResponse {
	returnId: string;
	/** The printable label: the link the seller copies or sends the buyer. */
	labelUrl: string;
	shareUrl: string;
	trackingNumber?: string | null;
	carrier?: string | null;
	labelCostCents?: number | null;
	/** The return already had this label; nothing was bought. */
	alreadyPurchased: boolean;
	/** Sent to the buyer through the order's messages (null = not asked). */
	sent?: boolean | null;
	/** The managing app was asked to send it (action authority). */
	relayed?: boolean | null;
}
export function CreateReturnLabelResponseFromJSON(json: any): CreateReturnLabelResponse {
	return CreateReturnLabelResponseFromJSONTyped(json, false);
}
export function CreateReturnLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnLabelResponse {
	if (json == null) return json;
	return {
		'returnId': json['returnId'],
		'labelUrl': json['labelUrl'],
		'shareUrl': json['shareUrl'],
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'labelCostCents': json['labelCostCents'] ?? undefined,
		'alreadyPurchased': json['alreadyPurchased'],
		'sent': json['sent'] ?? undefined,
		'relayed': json['relayed'] ?? undefined,
	};
}
export function CreateReturnLabelResponseToJSON(value?: CreateReturnLabelResponse | null): any {
	if (value == null) return value;
	return {
		'returnId': value.returnId,
		'labelUrl': value.labelUrl,
		'shareUrl': value.shareUrl,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
		'labelCostCents': value.labelCostCents,
		'alreadyPurchased': value.alreadyPurchased,
		'sent': value.sent,
		'relayed': value.relayed,
	};
}
