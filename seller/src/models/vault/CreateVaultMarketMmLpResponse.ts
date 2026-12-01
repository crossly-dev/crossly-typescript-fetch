import { exists } from '../../runtime.ts';
import { CreateVaultMarketMmLpResponseKey, CreateVaultMarketMmLpResponseKeyFromJSON, CreateVaultMarketMmLpResponseKeyToJSON } from './CreateVaultMarketMmLpResponseKey.ts';
export interface CreateVaultMarketMmLpResponse {
	id: string;
	program: CreateVaultMarketMmLpResponseProgramEnum;
	bookKey: string;
	key?: CreateVaultMarketMmLpResponseKey | null;
	status: string;
	meeting: boolean;
	level?: string | null;
	displayName?: string | null;
	appliedAt: string;
	approvedAt?: string | null;
	revokedAt?: string | null;
	revokeReason?: string | null;
}
export enum CreateVaultMarketMmLpResponseProgramEnum {
	Lp = 'lp',
	Dmm = 'dmm'
}
export function CreateVaultMarketMmLpResponseFromJSON(json: any): CreateVaultMarketMmLpResponse {
	return CreateVaultMarketMmLpResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketMmLpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketMmLpResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'program': json['program'],
		'bookKey': json['bookKey'],
		'key': !exists(json, 'key') ? undefined : CreateVaultMarketMmLpResponseKeyFromJSON(json['key']),
		'status': json['status'],
		'meeting': json['meeting'],
		'level': json['level'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'appliedAt': json['appliedAt'],
		'approvedAt': json['approvedAt'] ?? undefined,
		'revokedAt': json['revokedAt'] ?? undefined,
		'revokeReason': json['revokeReason'] ?? undefined,
	};
}
export function CreateVaultMarketMmLpResponseToJSON(value?: CreateVaultMarketMmLpResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'program': value.program,
		'bookKey': value.bookKey,
		'key': CreateVaultMarketMmLpResponseKeyToJSON(value.key),
		'status': value.status,
		'meeting': value.meeting,
		'level': value.level,
		'displayName': value.displayName,
		'appliedAt': value.appliedAt,
		'approvedAt': value.approvedAt,
		'revokedAt': value.revokedAt,
		'revokeReason': value.revokeReason,
	};
}
