export interface CreateCbxSubjectGrantRequest {
	baseUnits: any | null;
	kind: CreateCbxSubjectGrantRequestKindEnum;
	expiresAt?: string;
	batchId?: string;
	externalId?: string;
	memo?: string;
}
export enum CreateCbxSubjectGrantRequestKindEnum {
	AdCredit = 'grant_ad_credit',
	WholesaleCredit = 'grant_wholesale_credit',
	Promo = 'grant_promo',
	Makegood = 'grant_makegood'
}
export function CreateCbxSubjectGrantRequestFromJSON(json: any): CreateCbxSubjectGrantRequest {
	return CreateCbxSubjectGrantRequestFromJSONTyped(json, false);
}
export function CreateCbxSubjectGrantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectGrantRequest {
	if (json == null) return json;
	return {
		'baseUnits': json['baseUnits'],
		'kind': json['kind'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'batchId': json['batchId'] ?? undefined,
		'externalId': json['externalId'] ?? undefined,
		'memo': json['memo'] ?? undefined,
	};
}
export function CreateCbxSubjectGrantRequestToJSON(value?: CreateCbxSubjectGrantRequest | null): any {
	if (value == null) return value;
	return {
		'baseUnits': value.baseUnits,
		'kind': value.kind,
		'expiresAt': value.expiresAt,
		'batchId': value.batchId,
		'externalId': value.externalId,
		'memo': value.memo,
	};
}
