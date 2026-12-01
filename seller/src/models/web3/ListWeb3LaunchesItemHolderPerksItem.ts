export interface ListWeb3LaunchesItemHolderPerksItem {
	type: string;
	percent?: number;
	note?: string | null;
	hours?: number;
	creationRef?: string;
	/** The item's name as the creator picked it (shown to holders). */
	name?: string;
	tierId?: string;
	/** The tier's name when it was picked (shown to holders). */
	tierName?: string;
}
export function ListWeb3LaunchesItemHolderPerksItemFromJSON(json: any): ListWeb3LaunchesItemHolderPerksItem {
	return ListWeb3LaunchesItemHolderPerksItemFromJSONTyped(json, false);
}
export function ListWeb3LaunchesItemHolderPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3LaunchesItemHolderPerksItem {
	if (json == null) return json;
	return {
		'type': json['type'],
		'percent': json['percent'] ?? undefined,
		'note': json['note'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'creationRef': json['creationRef'] ?? undefined,
		'name': json['name'] ?? undefined,
		'tierId': json['tierId'] ?? undefined,
		'tierName': json['tierName'] ?? undefined,
	};
}
export function ListWeb3LaunchesItemHolderPerksItemToJSON(value?: ListWeb3LaunchesItemHolderPerksItem | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'percent': value.percent,
		'note': value.note,
		'hours': value.hours,
		'creationRef': value.creationRef,
		'name': value.name,
		'tierId': value.tierId,
		'tierName': value.tierName,
	};
}
