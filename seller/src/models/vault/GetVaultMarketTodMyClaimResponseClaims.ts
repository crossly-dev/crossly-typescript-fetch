import { exists } from '../../runtime.ts';
import { GetVaultMarketTodMyClaimResponseClaimsPlanned, GetVaultMarketTodMyClaimResponseClaimsPlannedFromJSON, GetVaultMarketTodMyClaimResponseClaimsPlannedToJSON } from './GetVaultMarketTodMyClaimResponseClaimsPlanned.ts';
export interface GetVaultMarketTodMyClaimResponseClaims {
	id: string;
	status: GetVaultMarketTodMyClaimResponseClaimsStatusEnum;
	label: string;
	holderName: string;
	editable: boolean;
	opsNote?: string | null;
	rejectReason?: string | null;
	createdAt: string;
	submittedAt?: string | null;
	waitEndsAt?: string | null;
	releasedAt?: string | null;
	documents: Array<{ [key: string]: any; }>;
	moved: number;
	held: number;
	planned?: GetVaultMarketTodMyClaimResponseClaimsPlanned | null;
}
export enum GetVaultMarketTodMyClaimResponseClaimsStatusEnum {
	Draft = 'draft',
	Submitted = 'submitted',
	Rejected = 'rejected',
	Withdrawn = 'withdrawn',
	Released = 'released',
	Waiting = 'waiting',
	NeedsInfo = 'needs_info',
	PartlyReleased = 'partly_released',
	Objected = 'objected'
}
export function GetVaultMarketTodMyClaimResponseClaimsFromJSON(json: any): GetVaultMarketTodMyClaimResponseClaims {
	return GetVaultMarketTodMyClaimResponseClaimsFromJSONTyped(json, false);
}
export function GetVaultMarketTodMyClaimResponseClaimsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodMyClaimResponseClaims {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'label': json['label'],
		'holderName': json['holderName'],
		'editable': json['editable'],
		'opsNote': json['opsNote'] ?? undefined,
		'rejectReason': json['rejectReason'] ?? undefined,
		'createdAt': json['createdAt'],
		'submittedAt': json['submittedAt'] ?? undefined,
		'waitEndsAt': json['waitEndsAt'] ?? undefined,
		'releasedAt': json['releasedAt'] ?? undefined,
		'documents': json['documents'],
		'moved': json['moved'],
		'held': json['held'],
		'planned': !exists(json, 'planned') ? undefined : GetVaultMarketTodMyClaimResponseClaimsPlannedFromJSON(json['planned']),
	};
}
export function GetVaultMarketTodMyClaimResponseClaimsToJSON(value?: GetVaultMarketTodMyClaimResponseClaims | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'label': value.label,
		'holderName': value.holderName,
		'editable': value.editable,
		'opsNote': value.opsNote,
		'rejectReason': value.rejectReason,
		'createdAt': value.createdAt,
		'submittedAt': value.submittedAt,
		'waitEndsAt': value.waitEndsAt,
		'releasedAt': value.releasedAt,
		'documents': value.documents,
		'moved': value.moved,
		'held': value.held,
		'planned': GetVaultMarketTodMyClaimResponseClaimsPlannedToJSON(value.planned),
	};
}
