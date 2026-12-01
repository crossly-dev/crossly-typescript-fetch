import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderProofOfDeliveryResponseScans,
  GetOrderProofOfDeliveryResponseScansFromJSON,
  GetOrderProofOfDeliveryResponseScansFromJSONTyped,
  GetOrderProofOfDeliveryResponseScansToJSON,
} from './GetOrderProofOfDeliveryResponseScans.ts';

export interface GetOrderProofOfDeliveryResponse {
  orderId: string;
  platform: string;
  platformOrderId?: string | null;
  itemTitle?: string | null;
  buyerUsername?: string | null;
  /**
   * The ZIP we shipped to, for comparison against the delivery scan.
   */
  shipToPostalCode?: string | null;
  shipToCityState?: string | null;
  carrier?: string | null;
  trackingNumber?: string | null;
  trackingUrl?: string | null;
  shippedAt?: string | null;
  deliveredAt?: string | null;
  deliveryLocation?: string | null;
  /**
   * Null means the carrier captured none — NOT that delivery is unproven.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'shipToPostalCode': !exists(json, 'shipToPostalCode') ? undefined : json['shipToPostalCode'],
    'shipToCityState': !exists(json, 'shipToCityState') ? undefined : json['shipToCityState'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'trackingUrl': !exists(json, 'trackingUrl') ? undefined : json['trackingUrl'],
    'shippedAt': !exists(json, 'shippedAt') ? undefined : json['shippedAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'deliveryLocation': !exists(json, 'deliveryLocation') ? undefined : json['deliveryLocation'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'deliveryPhotoUrl': !exists(json, 'deliveryPhotoUrl') ? undefined : json['deliveryPhotoUrl'],
    'signatureImageUrl': !exists(json, 'signatureImageUrl') ? undefined : json['signatureImageUrl'],
    'carrierDocumentUrl': !exists(json, 'carrierDocumentUrl') ? undefined : json['carrierDocumentUrl'],
    'receivedBy': !exists(json, 'receivedBy') ? undefined : json['receivedBy'],
    'scans': ((json['scans'] as Array<any>).map(GetOrderProofOfDeliveryResponseScansFromJSON)),
    'postalCodeMatches': !exists(json, 'postalCodeMatches') ? undefined : json['postalCodeMatches'],
    'gaps': json['gaps'],
  };
}

export function GetOrderProofOfDeliveryResponseToJSON(value?: GetOrderProofOfDeliveryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

