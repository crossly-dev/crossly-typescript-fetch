export interface UpdateBrandDropRequest {
	name?: string;
	description?: string | null;
	coverImageUrl?: string | null;
	dropAt?: string;
	buyerApiEnabled?: boolean;
	perCustomerLimit?: number | null;
	previewFrom?: string | null;
	endsAt?: string | null;
	status?: UpdateBrandDropRequestStatusEnum;
}
export enum UpdateBrandDropRequestStatusEnum {
	Draft = 'draft',
	Cancelled = 'cancelled',
	Scheduled = 'scheduled',
	PendingReview = 'pending_review'
}
export function UpdateBrandDropRequestFromJSON(json: any): UpdateBrandDropRequest {
	return UpdateBrandDropRequestFromJSONTyped(json, false);
}
export function UpdateBrandDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandDropRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'dropAt': json['dropAt'] ?? undefined,
		'buyerApiEnabled': json['buyerApiEnabled'] ?? undefined,
		'perCustomerLimit': json['perCustomerLimit'] ?? undefined,
		'previewFrom': json['previewFrom'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function UpdateBrandDropRequestToJSON(value?: UpdateBrandDropRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'dropAt': value.dropAt,
		'buyerApiEnabled': value.buyerApiEnabled,
		'perCustomerLimit': value.perCustomerLimit,
		'previewFrom': value.previewFrom,
		'endsAt': value.endsAt,
		'status': value.status,
	};
}
