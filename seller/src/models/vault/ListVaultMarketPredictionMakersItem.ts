export interface ListVaultMarketPredictionMakersItem {
	id: string;
	userId: string;
	seriesId?: string | null;
	status: string;
	rebateCentiCentsPerContract: number;
	note?: string | null;
	createdAt: string;
	approvedAt?: string | null;
}
export function ListVaultMarketPredictionMakersItemFromJSON(json: any): ListVaultMarketPredictionMakersItem {
	return ListVaultMarketPredictionMakersItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionMakersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionMakersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'userId': json['userId'],
		'seriesId': json['seriesId'] ?? undefined,
		'status': json['status'],
		'rebateCentiCentsPerContract': json['rebateCentiCentsPerContract'],
		'note': json['note'] ?? undefined,
		'createdAt': json['createdAt'],
		'approvedAt': json['approvedAt'] ?? undefined,
	};
}
export function ListVaultMarketPredictionMakersItemToJSON(value?: ListVaultMarketPredictionMakersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'userId': value.userId,
		'seriesId': value.seriesId,
		'status': value.status,
		'rebateCentiCentsPerContract': value.rebateCentiCentsPerContract,
		'note': value.note,
		'createdAt': value.createdAt,
		'approvedAt': value.approvedAt,
	};
}
