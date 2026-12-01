export interface ListVaultMarketGradingItem {
	id: string;
	vaultItemId: string;
	submissionId: string;
	status: ListVaultMarketGradingItemStatusEnum;
	submissionStatus: string;
	graderSlug: string;
	tierSlug?: string | null;
	runId?: string | null;
	chargedCents: number;
	gradeKey?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	createdAt: string;
	closedAt?: string | null;
}
export enum ListVaultMarketGradingItemStatusEnum {
	Active = 'active',
	Graded = 'graded',
	Returned = 'returned'
}
export function ListVaultMarketGradingItemFromJSON(json: any): ListVaultMarketGradingItem {
	return ListVaultMarketGradingItemFromJSONTyped(json, false);
}
export function ListVaultMarketGradingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'vaultItemId': json['vaultItemId'],
		'submissionId': json['submissionId'],
		'status': json['status'],
		'submissionStatus': json['submissionStatus'],
		'graderSlug': json['graderSlug'],
		'tierSlug': json['tierSlug'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'chargedCents': json['chargedCents'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'createdAt': json['createdAt'],
		'closedAt': json['closedAt'] ?? undefined,
	};
}
export function ListVaultMarketGradingItemToJSON(value?: ListVaultMarketGradingItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'vaultItemId': value.vaultItemId,
		'submissionId': value.submissionId,
		'status': value.status,
		'submissionStatus': value.submissionStatus,
		'graderSlug': value.graderSlug,
		'tierSlug': value.tierSlug,
		'runId': value.runId,
		'chargedCents': value.chargedCents,
		'gradeKey': value.gradeKey,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'createdAt': value.createdAt,
		'closedAt': value.closedAt,
	};
}
