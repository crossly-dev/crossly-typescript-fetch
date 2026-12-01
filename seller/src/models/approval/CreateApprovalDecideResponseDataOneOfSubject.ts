export interface CreateApprovalDecideResponseDataOneOfSubject {
	listingId?: string | null;
	orderId?: string | null;
	itemId?: string | null;
	platform?: string | null;
}
export function CreateApprovalDecideResponseDataOneOfSubjectFromJSON(json: any): CreateApprovalDecideResponseDataOneOfSubject {
	return CreateApprovalDecideResponseDataOneOfSubjectFromJSONTyped(json, false);
}
export function CreateApprovalDecideResponseDataOneOfSubjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOfSubject {
	if (json == null) return json;
	return {
		'listingId': json['listingId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
		'platform': json['platform'] ?? undefined,
	};
}
export function CreateApprovalDecideResponseDataOneOfSubjectToJSON(value?: CreateApprovalDecideResponseDataOneOfSubject | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'orderId': value.orderId,
		'itemId': value.itemId,
		'platform': value.platform,
	};
}
