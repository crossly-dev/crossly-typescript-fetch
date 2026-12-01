import { exists } from '../../runtime.ts';
import { ListPassportsItemGrading, ListPassportsItemGradingFromJSON, ListPassportsItemGradingToJSON } from '../passport/ListPassportsItemGrading.ts';
import { PassportResponseDataDetails, PassportResponseDataDetailsFromJSON, PassportResponseDataDetailsToJSON } from './PassportResponseDataDetails.ts';
export interface PassportResponseData {
	id: string;
	code: string;
	/** The passport page. */
	url: string;
	/** What to write to an NFC tag / print as a QR (counted as scans). */
	nfcUrl: string;
	qrUrl: string;
	/** The Crossly listing a passport made the old way was issued on. */
	platformListingId?: string | null;
	inventoryItemId?: string | null;
	inventoryUnitId?: string | null;
	draftId?: string | null;
	/** draft | active | revoked */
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
	/** The current owner has tapped it since buying ("in its owner's hands"). */
	claimedAt?: string | null;
	activatedAt?: string | null;
	createdAt: string;
}
export function PassportResponseDataFromJSON(json: any): PassportResponseData {
	return PassportResponseDataFromJSONTyped(json, false);
}
export function PassportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): PassportResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'url': json['url'],
		'nfcUrl': json['nfcUrl'],
		'qrUrl': json['qrUrl'],
		'platformListingId': json['platformListingId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'inventoryUnitId': json['inventoryUnitId'] ?? undefined,
		'draftId': json['draftId'] ?? undefined,
		'status': json['status'],
		'custody': json['custody'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'photos': json['photos'],
		'details': PassportResponseDataDetailsFromJSON(json['details']),
		'grading': !exists(json, 'grading') ? undefined : ListPassportsItemGradingFromJSON(json['grading']),
		'tagUid': json['tagUid'] ?? undefined,
		'tagLocked': json['tagLocked'],
		'tagWrittenAt': json['tagWrittenAt'] ?? undefined,
		'nfcScans': json['nfcScans'],
		'qrScans': json['qrScans'],
		'lastScannedAt': json['lastScannedAt'] ?? undefined,
		'printCount': json['printCount'],
		'lastPrintedAt': json['lastPrintedAt'] ?? undefined,
		'claimedAt': json['claimedAt'] ?? undefined,
		'activatedAt': json['activatedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function PassportResponseDataToJSON(value?: PassportResponseData | null): any {
	if (value == null) return value;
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
