import { exists } from '../../runtime.ts';
export interface ListPrintMailJobsItem {
	id: string;
	sellerUserId: string;
	collectionId: string;
	designVersion: number;
	credentialId?: string | null;
	provider: string;
	mode: string;
	format: string;
	recipientCount: number;
	pdfUrl?: string | null;
	estimateCents?: number | null;
	estimateBasis?: string | null;
	status: string;
	confirmedAt?: Date | null;
	confirmedByUserId?: string | null;
	error?: string | null;
	createdAt: Date;
	updatedAt: Date;
}
export function ListPrintMailJobsItemFromJSON(json: any): ListPrintMailJobsItem {
	return ListPrintMailJobsItemFromJSONTyped(json, false);
}
export function ListPrintMailJobsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPrintMailJobsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sellerUserId': json['sellerUserId'],
		'collectionId': json['collectionId'],
		'designVersion': json['designVersion'],
		'credentialId': json['credentialId'] ?? undefined,
		'provider': json['provider'],
		'mode': json['mode'],
		'format': json['format'],
		'recipientCount': json['recipientCount'],
		'pdfUrl': json['pdfUrl'] ?? undefined,
		'estimateCents': json['estimateCents'] ?? undefined,
		'estimateBasis': json['estimateBasis'] ?? undefined,
		'status': json['status'],
		'confirmedAt': !exists(json, 'confirmedAt') ? undefined : (json['confirmedAt'] === null ? null : new Date(json['confirmedAt'])),
		'confirmedByUserId': json['confirmedByUserId'] ?? undefined,
		'error': json['error'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
	};
}
export function ListPrintMailJobsItemToJSON(value?: ListPrintMailJobsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sellerUserId': value.sellerUserId,
		'collectionId': value.collectionId,
		'designVersion': value.designVersion,
		'credentialId': value.credentialId,
		'provider': value.provider,
		'mode': value.mode,
		'format': value.format,
		'recipientCount': value.recipientCount,
		'pdfUrl': value.pdfUrl,
		'estimateCents': value.estimateCents,
		'estimateBasis': value.estimateBasis,
		'status': value.status,
		'confirmedAt': value.confirmedAt === undefined ? undefined : (value.confirmedAt === null ? null : value.confirmedAt.toISOString()),
		'confirmedByUserId': value.confirmedByUserId,
		'error': value.error,
		'createdAt': (value.createdAt.toISOString()),
		'updatedAt': (value.updatedAt.toISOString()),
	};
}
