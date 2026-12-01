export interface GetCreatorCollectionResponseDataLaunchStatsRecentMints {
	at: string;
	to: string;
	quantity: number;
	airdrop: boolean;
	tx?: string | null;
}
export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON(json: any): GetCreatorCollectionResponseDataLaunchStatsRecentMints {
	return GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSONTyped(json, false);
}
export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunchStatsRecentMints {
	if (json == null) return json;
	return {
		'at': json['at'],
		'to': json['to'],
		'quantity': json['quantity'],
		'airdrop': json['airdrop'],
		'tx': json['tx'] ?? undefined,
	};
}
export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON(value?: GetCreatorCollectionResponseDataLaunchStatsRecentMints | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'to': value.to,
		'quantity': value.quantity,
		'airdrop': value.airdrop,
		'tx': value.tx,
	};
}
