import { exists } from '../../runtime.ts';
export interface GetVaultMarketDealerResponseDealer {
	status: string;
	businessName?: string | null;
	appliedAt: Date;
	approvedAt?: Date | null;
	revokeReason?: string | null;
}
export function GetVaultMarketDealerResponseDealerFromJSON(json: any): GetVaultMarketDealerResponseDealer {
	return GetVaultMarketDealerResponseDealerFromJSONTyped(json, false);
}
export function GetVaultMarketDealerResponseDealerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDealerResponseDealer {
	if (json == null) return json;
	return {
		'status': json['status'],
		'businessName': json['businessName'] ?? undefined,
		'appliedAt': (new Date(json['appliedAt'])),
		'approvedAt': !exists(json, 'approvedAt') ? undefined : (json['approvedAt'] === null ? null : new Date(json['approvedAt'])),
		'revokeReason': json['revokeReason'] ?? undefined,
	};
}
export function GetVaultMarketDealerResponseDealerToJSON(value?: GetVaultMarketDealerResponseDealer | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'businessName': value.businessName,
		'appliedAt': (value.appliedAt.toISOString()),
		'approvedAt': value.approvedAt === undefined ? undefined : (value.approvedAt === null ? null : value.approvedAt.toISOString()),
		'revokeReason': value.revokeReason,
	};
}
