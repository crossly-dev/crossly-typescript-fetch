import { exists } from '../../runtime.ts';
export interface CreateBuyerCompanyApprovalResponseData {
	id: string;
	createdAt: Date;
	expiresAt?: Date | null;
	status: string;
	note?: string | null;
	sellerUserId: string;
	amountCents: number;
	poReference?: string | null;
	decidedAt?: Date | null;
	decisionNote?: string | null;
	usedAt?: Date | null;
	requesterUserId: string;
	companyId: string;
	decidedByUserId?: string | null;
}
export function CreateBuyerCompanyApprovalResponseDataFromJSON(json: any): CreateBuyerCompanyApprovalResponseData {
	return CreateBuyerCompanyApprovalResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerCompanyApprovalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCompanyApprovalResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'amountCents': json['amountCents'],
		'poReference': json['poReference'] ?? undefined,
		'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
		'decisionNote': json['decisionNote'] ?? undefined,
		'usedAt': !exists(json, 'usedAt') ? undefined : (json['usedAt'] === null ? null : new Date(json['usedAt'])),
		'requesterUserId': json['requesterUserId'],
		'companyId': json['companyId'],
		'decidedByUserId': json['decidedByUserId'] ?? undefined,
	};
}
export function CreateBuyerCompanyApprovalResponseDataToJSON(value?: CreateBuyerCompanyApprovalResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
		'status': value.status,
		'note': value.note,
		'sellerUserId': value.sellerUserId,
		'amountCents': value.amountCents,
		'poReference': value.poReference,
		'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
		'decisionNote': value.decisionNote,
		'usedAt': value.usedAt === undefined ? undefined : (value.usedAt === null ? null : value.usedAt.toISOString()),
		'requesterUserId': value.requesterUserId,
		'companyId': value.companyId,
		'decidedByUserId': value.decidedByUserId,
	};
}
