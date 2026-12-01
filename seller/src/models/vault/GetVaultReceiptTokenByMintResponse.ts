export interface GetVaultReceiptTokenByMintResponse {
	mint: string;
	receiptNo: string;
	status: GetVaultReceiptTokenByMintResponseStatusEnum;
	statusText: string;
	frozen: boolean;
	bookKey?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	unitOnShelf: boolean;
	programId: string;
	cluster: string;
	liveAt?: string | null;
	closedAt?: string | null;
}
export enum GetVaultReceiptTokenByMintResponseStatusEnum {
	Expired = 'expired',
	Live = 'live',
	Pending = 'pending',
	Conflict = 'conflict',
	Frozen = 'frozen',
	Burned = 'burned'
}
export function GetVaultReceiptTokenByMintResponseFromJSON(json: any): GetVaultReceiptTokenByMintResponse {
	return GetVaultReceiptTokenByMintResponseFromJSONTyped(json, false);
}
export function GetVaultReceiptTokenByMintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultReceiptTokenByMintResponse {
	if (json == null) return json;
	return {
		'mint': json['mint'],
		'receiptNo': json['receiptNo'],
		'status': json['status'],
		'statusText': json['statusText'],
		'frozen': json['frozen'],
		'bookKey': json['bookKey'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'unitOnShelf': json['unitOnShelf'],
		'programId': json['programId'],
		'cluster': json['cluster'],
		'liveAt': json['liveAt'] ?? undefined,
		'closedAt': json['closedAt'] ?? undefined,
	};
}
export function GetVaultReceiptTokenByMintResponseToJSON(value?: GetVaultReceiptTokenByMintResponse | null): any {
	if (value == null) return value;
	return {
		'mint': value.mint,
		'receiptNo': value.receiptNo,
		'status': value.status,
		'statusText': value.statusText,
		'frozen': value.frozen,
		'bookKey': value.bookKey,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'unitOnShelf': value.unitOnShelf,
		'programId': value.programId,
		'cluster': value.cluster,
		'liveAt': value.liveAt,
		'closedAt': value.closedAt,
	};
}
