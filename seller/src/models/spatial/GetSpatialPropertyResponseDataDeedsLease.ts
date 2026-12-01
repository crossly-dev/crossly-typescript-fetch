import { exists } from '../../runtime.ts';
export interface GetSpatialPropertyResponseDataDeedsLease {
	id: string;
	createdAt: Date;
	status: string;
	ownerUserId: string;
	endedAt?: Date | null;
	rail?: string | null;
	plotId: string;
	paidThrough?: Date | null;
	deedId: string;
	tenantUserId?: string | null;
	tenantSceneId?: string | null;
	rentWeeklyCents: number;
	termsFrozenAt?: Date | null;
	endReason?: string | null;
	autopay: boolean;
	address?: string | null;
	label?: string | null;
	tenantName?: string | null;
}
export function GetSpatialPropertyResponseDataDeedsLeaseFromJSON(json: any): GetSpatialPropertyResponseDataDeedsLease {
	return GetSpatialPropertyResponseDataDeedsLeaseFromJSONTyped(json, false);
}
export function GetSpatialPropertyResponseDataDeedsLeaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseDataDeedsLease {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'status': json['status'],
		'ownerUserId': json['ownerUserId'],
		'endedAt': !exists(json, 'endedAt') ? undefined : (json['endedAt'] === null ? null : new Date(json['endedAt'])),
		'rail': json['rail'] ?? undefined,
		'plotId': json['plotId'],
		'paidThrough': !exists(json, 'paidThrough') ? undefined : (json['paidThrough'] === null ? null : new Date(json['paidThrough'])),
		'deedId': json['deedId'],
		'tenantUserId': json['tenantUserId'] ?? undefined,
		'tenantSceneId': json['tenantSceneId'] ?? undefined,
		'rentWeeklyCents': json['rentWeeklyCents'],
		'termsFrozenAt': !exists(json, 'termsFrozenAt') ? undefined : (json['termsFrozenAt'] === null ? null : new Date(json['termsFrozenAt'])),
		'endReason': json['endReason'] ?? undefined,
		'autopay': json['autopay'],
		'address': json['address'] ?? undefined,
		'label': json['label'] ?? undefined,
		'tenantName': json['tenantName'] ?? undefined,
	};
}
export function GetSpatialPropertyResponseDataDeedsLeaseToJSON(value?: GetSpatialPropertyResponseDataDeedsLease | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'status': value.status,
		'ownerUserId': value.ownerUserId,
		'endedAt': value.endedAt === undefined ? undefined : (value.endedAt === null ? null : value.endedAt.toISOString()),
		'rail': value.rail,
		'plotId': value.plotId,
		'paidThrough': value.paidThrough === undefined ? undefined : (value.paidThrough === null ? null : value.paidThrough.toISOString()),
		'deedId': value.deedId,
		'tenantUserId': value.tenantUserId,
		'tenantSceneId': value.tenantSceneId,
		'rentWeeklyCents': value.rentWeeklyCents,
		'termsFrozenAt': value.termsFrozenAt === undefined ? undefined : (value.termsFrozenAt === null ? null : value.termsFrozenAt.toISOString()),
		'endReason': value.endReason,
		'autopay': value.autopay,
		'address': value.address,
		'label': value.label,
		'tenantName': value.tenantName,
	};
}
