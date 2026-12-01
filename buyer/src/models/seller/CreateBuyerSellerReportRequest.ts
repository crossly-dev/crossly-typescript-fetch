export interface CreateBuyerSellerReportRequest {
	/** What the seller did. */
	reason: CreateBuyerSellerReportRequestReasonEnum;
	/** Anything that helps the review. */
	details?: string;
	/** Your order from this seller, if any. */
	purchaseId?: string;
}
export enum CreateBuyerSellerReportRequestReasonEnum {
	Scam = 'scam',
	OffPlatform = 'off_platform',
	NotShipped = 'not_shipped',
	Counterfeit = 'counterfeit',
	Harassment = 'harassment',
	FeeAvoidance = 'fee_avoidance',
	Other = 'other'
}
export function CreateBuyerSellerReportRequestFromJSON(json: any): CreateBuyerSellerReportRequest {
	return CreateBuyerSellerReportRequestFromJSONTyped(json, false);
}
export function CreateBuyerSellerReportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerReportRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'details': json['details'] ?? undefined,
		'purchaseId': json['purchaseId'] ?? undefined,
	};
}
export function CreateBuyerSellerReportRequestToJSON(value?: CreateBuyerSellerReportRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'details': value.details,
		'purchaseId': value.purchaseId,
	};
}
