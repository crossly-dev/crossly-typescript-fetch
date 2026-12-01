export interface ListVaultMarketProRewardsItem {
	id: string;
	createdAt: Date;
	userId: string;
	day: string;
	cents: number;
	bookKey: string;
	instructionId?: string | null;
}
export function ListVaultMarketProRewardsItemFromJSON(json: any): ListVaultMarketProRewardsItem {
	return ListVaultMarketProRewardsItemFromJSONTyped(json, false);
}
export function ListVaultMarketProRewardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProRewardsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'day': json['day'],
		'cents': json['cents'],
		'bookKey': json['bookKey'],
		'instructionId': json['instructionId'] ?? undefined,
	};
}
export function ListVaultMarketProRewardsItemToJSON(value?: ListVaultMarketProRewardsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'day': value.day,
		'cents': value.cents,
		'bookKey': value.bookKey,
		'instructionId': value.instructionId,
	};
}
