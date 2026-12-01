export interface CreateOrderPlatformLabelPullResponse {
	url?: string;
	persisted?: boolean;
	expiresInSeconds?: number;
	provenance: CreateOrderPlatformLabelPullResponseProvenanceEnum;
	shippingLabelUrl?: string;
	trackingNumber?: string | null;
}
export enum CreateOrderPlatformLabelPullResponseProvenanceEnum {
	Verified = 'verified',
	Provisional = 'provisional'
}
export function CreateOrderPlatformLabelPullResponseFromJSON(json: any): CreateOrderPlatformLabelPullResponse {
	return CreateOrderPlatformLabelPullResponseFromJSONTyped(json, false);
}
export function CreateOrderPlatformLabelPullResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPlatformLabelPullResponse {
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
export function CreateOrderPlatformLabelPullResponseToJSON(value?: CreateOrderPlatformLabelPullResponse | null): any {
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
