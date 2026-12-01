import { exists } from '../../runtime.ts';
import { ListPassportsItemGrading, ListPassportsItemGradingFromJSON, ListPassportsItemGradingToJSON } from './ListPassportsItemGrading.ts';
export interface ListPassportsItem {
	id: string;
	code: string;
	url: string;
	nfcUrl: string;
	qrUrl: string;
	platformListingId?: string | null;
	inventoryItemId?: string | null;
	inventoryUnitId?: string | null;
	draftId?: string | null;
	status: string;
	custody: string;
	title?: string | null;
	imageUrl?: string | null;
	photos: Array<string>;
	details: { [key: string]: any; };
	grading?: ListPassportsItemGrading | null;
	tagUid?: string | null;
	tagLocked: boolean;
	tagWrittenAt?: string | null;
	nfcScans: number;
	qrScans: number;
	lastScannedAt?: string | null;
	printCount: number;
	lastPrintedAt?: string | null;
	claimedAt?: string | null;
	activatedAt?: string | null;
	createdAt: string;
}
export function ListPassportsItemFromJSON(json: any): ListPassportsItem {
	return ListPassportsItemFromJSONTyped(json, false);
}
export function ListPassportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPassportsItem {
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
		'details': json['details'],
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
export function ListPassportsItemToJSON(value?: ListPassportsItem | null): any {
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
		'details': value.details,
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
