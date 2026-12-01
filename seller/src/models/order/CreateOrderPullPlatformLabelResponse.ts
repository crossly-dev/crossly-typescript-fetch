export interface CreateOrderPullPlatformLabelResponse {
	url?: string;
	persisted?: boolean;
	expiresInSeconds?: number;
	provenance: CreateOrderPullPlatformLabelResponseProvenanceEnum;
	shippingLabelUrl?: string;
	trackingNumber?: string | null;
}
export enum CreateOrderPullPlatformLabelResponseProvenanceEnum {
	Verified = 'verified',
	Provisional = 'provisional'
}
export function CreateOrderPullPlatformLabelResponseFromJSON(json: any): CreateOrderPullPlatformLabelResponse {
	return CreateOrderPullPlatformLabelResponseFromJSONTyped(json, false);
}
export function CreateOrderPullPlatformLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPullPlatformLabelResponse {
	if (json == null) return json;
	return {
		'url': json['url'] ?? undefined,
		'persisted': json['persisted'] ?? undefined,
		'expiresInSeconds': json['expiresInSeconds'] ?? undefined,
		'provenance': json['provenance'],
		'shippingLabelUrl': json['shippingLabelUrl'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
	};
}
export function CreateOrderPullPlatformLabelResponseToJSON(value?: CreateOrderPullPlatformLabelResponse | null): any {
	if (value == null) return value;
	return {
		'url': value.url,
		'persisted': value.persisted,
		'expiresInSeconds': value.expiresInSeconds,
		'provenance': value.provenance,
		'shippingLabelUrl': value.shippingLabelUrl,
		'trackingNumber': value.trackingNumber,
	};
}
