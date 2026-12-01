import { GetOrderProofOfDeliveryResponseScans, GetOrderProofOfDeliveryResponseScansFromJSON, GetOrderProofOfDeliveryResponseScansToJSON } from './GetOrderProofOfDeliveryResponseScans.ts';
export interface GetOrderProofOfDeliveryResponse {
	orderId: string;
	platform: string;
	platformOrderId?: string | null;
	itemTitle?: string | null;
	buyerUsername?: string | null;
	/** The ZIP we shipped to, for comparison against the delivery scan. */
	shipToPostalCode?: string | null;
	shipToCityState?: string | null;
	carrier?: string | null;
	trackingNumber?: string | null;
	trackingUrl?: string | null;
	shippedAt?: string | null;
	deliveredAt?: string | null;
	deliveryLocation?: string | null;
	/** Null means the carrier captured none — NOT that delivery is unproven. */
	signature?: string | null;
	/**
	 * The carrier's own artefacts, rehosted on our CDN (7C,
	 * services/dispute/delivery-evidence.ts): UPS's photo of the parcel at the
	 * door and the signature image, and the carrier's proof-of-delivery
	 * document (UPS letter, FedEx signed POD). Null when the carrier has none.
	 */
	deliveryPhotoUrl?: string | null;
	signatureImageUrl?: string | null;
	carrierDocumentUrl?: string | null;
	receivedBy?: string | null;
	scans: Array<GetOrderProofOfDeliveryResponseScans>;
	/**
	 * Does the delivery scan's location contain the ZIP we shipped to?
	 * 
	 * `null` when either side is missing, which is different from `false`. A
	 * false says the carrier delivered somewhere else — a serious claim — and
	 * it must never be produced by a missing field.
	 */
	postalCodeMatches?: boolean | null;
	/**
	 * Why this document is weak, stated plainly so the seller isn't surprised
	 * by the marketplace's response.
	 */
	gaps: Array<string>;
}
export function GetOrderProofOfDeliveryResponseFromJSON(json: any): GetOrderProofOfDeliveryResponse {
	return GetOrderProofOfDeliveryResponseFromJSONTyped(json, false);
}
export function GetOrderProofOfDeliveryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderProofOfDeliveryResponse {
	if (json == null) return json;
	return {
		'orderId': json['orderId'],
		'platform': json['platform'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'buyerUsername': json['buyerUsername'] ?? undefined,
		'shipToPostalCode': json['shipToPostalCode'] ?? undefined,
		'shipToCityState': json['shipToCityState'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'trackingUrl': json['trackingUrl'] ?? undefined,
		'shippedAt': json['shippedAt'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
		'deliveryLocation': json['deliveryLocation'] ?? undefined,
		'signature': json['signature'] ?? undefined,
		'deliveryPhotoUrl': json['deliveryPhotoUrl'] ?? undefined,
		'signatureImageUrl': json['signatureImageUrl'] ?? undefined,
		'carrierDocumentUrl': json['carrierDocumentUrl'] ?? undefined,
		'receivedBy': json['receivedBy'] ?? undefined,
		'scans': ((json['scans'] as Array<any>).map(GetOrderProofOfDeliveryResponseScansFromJSON)),
		'postalCodeMatches': json['postalCodeMatches'] ?? undefined,
		'gaps': json['gaps'],
	};
}
export function GetOrderProofOfDeliveryResponseToJSON(value?: GetOrderProofOfDeliveryResponse | null): any {
	if (value == null) return value;
	return {
		'orderId': value.orderId,
		'platform': value.platform,
		'platformOrderId': value.platformOrderId,
		'itemTitle': value.itemTitle,
		'buyerUsername': value.buyerUsername,
		'shipToPostalCode': value.shipToPostalCode,
		'shipToCityState': value.shipToCityState,
		'carrier': value.carrier,
		'trackingNumber': value.trackingNumber,
		'trackingUrl': value.trackingUrl,
		'shippedAt': value.shippedAt,
		'deliveredAt': value.deliveredAt,
		'deliveryLocation': value.deliveryLocation,
		'signature': value.signature,
		'deliveryPhotoUrl': value.deliveryPhotoUrl,
		'signatureImageUrl': value.signatureImageUrl,
		'carrierDocumentUrl': value.carrierDocumentUrl,
		'receivedBy': value.receivedBy,
		'scans': ((value.scans as Array<any>).map(GetOrderProofOfDeliveryResponseScansToJSON)),
		'postalCodeMatches': value.postalCodeMatches,
		'gaps': value.gaps,
	};
}
