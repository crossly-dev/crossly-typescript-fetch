import { exists, mapValues } from '../../runtime.ts';
import {
  ListPassportsItemGrading,
  ListPassportsItemGradingFromJSON,
  ListPassportsItemGradingFromJSONTyped,
  ListPassportsItemGradingToJSON,
} from '../passport/ListPassportsItemGrading.ts';
import {
  PassportResponseDataDetails,
  PassportResponseDataDetailsFromJSON,
  PassportResponseDataDetailsFromJSONTyped,
  PassportResponseDataDetailsToJSON,
} from './PassportResponseDataDetails.ts';

export interface PassportResponseData {
  id: string;
  code: string;
  /**
   * The passport page.
   */
  url: string;
  /**
   * What to write to an NFC tag / print as a QR (counted as scans).
   */
  nfcUrl: string;
  qrUrl: string;
  /**
   * The Crossly listing a passport made the old way was issued on.
   */
  platformListingId?: string | null;
  inventoryItemId?: string | null;
  inventoryUnitId?: string | null;
  draftId?: string | null;
  /**
   * draft | active | revoked
   */
  status: string;
  custody: string;
  title?: string | null;
  imageUrl?: string | null;
  photos: Array<string>;
  details: PassportResponseDataDetails;
  grading?: ListPassportsItemGrading | null;
  tagUid?: string | null;
  tagLocked: boolean;
  tagWrittenAt?: string | null;
  nfcScans: number;
  qrScans: number;
  lastScannedAt?: string | null;
  printCount: number;
  lastPrintedAt?: string | null;
  /**
   * The current owner has tapped it since buying ("in its owner's hands").
   */
  claimedAt?: string | null;
  activatedAt?: string | null;
  createdAt: string;
}

export function PassportResponseDataFromJSON(json: any): PassportResponseData {
  return PassportResponseDataFromJSONTyped(json, false);
}

export function PassportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'url': json['url'],
    'nfcUrl': json['nfcUrl'],
    'qrUrl': json['qrUrl'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'inventoryUnitId': !exists(json, 'inventoryUnitId') ? undefined : json['inventoryUnitId'],
    'draftId': !exists(json, 'draftId') ? undefined : json['draftId'],
    'status': json['status'],
    'custody': json['custody'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'photos': json['photos'],
    'details': PassportResponseDataDetailsFromJSON(json['details']),
    'grading': !exists(json, 'grading') ? undefined : ListPassportsItemGradingFromJSON(json['grading']),
    'tagUid': !exists(json, 'tagUid') ? undefined : json['tagUid'],
    'tagLocked': json['tagLocked'],
    'tagWrittenAt': !exists(json, 'tagWrittenAt') ? undefined : json['tagWrittenAt'],
    'nfcScans': json['nfcScans'],
    'qrScans': json['qrScans'],
    'lastScannedAt': !exists(json, 'lastScannedAt') ? undefined : json['lastScannedAt'],
    'printCount': json['printCount'],
    'lastPrintedAt': !exists(json, 'lastPrintedAt') ? undefined : json['lastPrintedAt'],
    'claimedAt': !exists(json, 'claimedAt') ? undefined : json['claimedAt'],
    'activatedAt': !exists(json, 'activatedAt') ? undefined : json['activatedAt'],
    'createdAt': json['createdAt'],
  };
}

export function PassportResponseDataToJSON(value?: PassportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'url': value.url,
    'nfcUrl': value.nfcUrl,
    'qrUrl': value.qrUrl,
    'platformListingId': value.platformListingId,
    'inventoryItemId': value.inventoryItemId,
    'inventoryUnitId': value.inventoryUnitId,
    'draftId': value.draftId,
    'status': value.status,
    'custody': value.custody,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'photos': value.photos,
    'details': PassportResponseDataDetailsToJSON(value.details),
    'grading': ListPassportsItemGradingToJSON(value.grading),
    'tagUid': value.tagUid,
    'tagLocked': value.tagLocked,
    'tagWrittenAt': value.tagWrittenAt,
    'nfcScans': value.nfcScans,
    'qrScans': value.qrScans,
    'lastScannedAt': value.lastScannedAt,
    'printCount': value.printCount,
    'lastPrintedAt': value.lastPrintedAt,
    'claimedAt': value.claimedAt,
    'activatedAt': value.activatedAt,
    'createdAt': value.createdAt,
  };
}

