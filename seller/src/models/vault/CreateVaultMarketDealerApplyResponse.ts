export interface CreateVaultMarketDealerApplyResponse {
	userId: string;
	status: string;
	businessName?: string | null;
	note?: string | null;
	maxNotionalCents?: number | null;
	maxOpenOrders?: number | null;
	appliedAt: string;
	approvedAt?: string | null;
	revokedAt?: string | null;
	revokeReason?: string | null;
}
export function CreateVaultMarketDealerApplyResponseFromJSON(json: any): CreateVaultMarketDealerApplyResponse {
	return CreateVaultMarketDealerApplyResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketDealerApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDealerApplyResponse {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'status': json['status'],
		'businessName': json['businessName'] ?? undefined,
		'note': json['note'] ?? undefined,
		'maxNotionalCents': json['maxNotionalCents'] ?? undefined,
		'maxOpenOrders': json['maxOpenOrders'] ?? undefined,
		'appliedAt': json['appliedAt'],
		'approvedAt': json['approvedAt'] ?? undefined,
		'revokedAt': json['revokedAt'] ?? undefined,
		'revokeReason': json['revokeReason'] ?? undefined,
	};
}
export function CreateVaultMarketDealerApplyResponseToJSON(value?: CreateVaultMarketDealerApplyResponse | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'status': value.status,
		'businessName': value.businessName,
		'note': value.note,
		'maxNotionalCents': value.maxNotionalCents,
		'maxOpenOrders': value.maxOpenOrders,
		'appliedAt': value.appliedAt,
		'approvedAt': value.approvedAt,
		'revokedAt': value.revokedAt,
		'revokeReason': value.revokeReason,
	};
}
