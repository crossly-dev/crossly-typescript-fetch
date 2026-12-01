export interface ListWeb3LaunchPerksItemConfig {
	type: string;
	percentOffBps?: number;
	/** Empty = every one of the creator's stores. */
	storefrontIds?: Array<string>;
	hours?: number;
	cosmeticId?: string;
	storefrontId?: string;
	tierId?: string;
	minutes?: number;
	eventId?: string;
}
export function ListWeb3LaunchPerksItemConfigFromJSON(json: any): ListWeb3LaunchPerksItemConfig {
	return ListWeb3LaunchPerksItemConfigFromJSONTyped(json, false);
}
export function ListWeb3LaunchPerksItemConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchPerksItemConfig {
	if (json == null) return json;
	return {
		'type': json['type'],
		'percentOffBps': json['percentOffBps'] ?? undefined,
		'storefrontIds': json['storefrontIds'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'tierId': json['tierId'] ?? undefined,
		'minutes': json['minutes'] ?? undefined,
		'eventId': json['eventId'] ?? undefined,
	};
}
export function ListWeb3LaunchPerksItemConfigToJSON(value?: ListWeb3LaunchPerksItemConfig | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'percentOffBps': value.percentOffBps,
		'storefrontIds': value.storefrontIds,
		'hours': value.hours,
		'cosmeticId': value.cosmeticId,
		'storefrontId': value.storefrontId,
		'tierId': value.tierId,
		'minutes': value.minutes,
		'eventId': value.eventId,
	};
}
