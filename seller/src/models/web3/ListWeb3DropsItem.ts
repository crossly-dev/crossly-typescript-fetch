export interface ListWeb3DropsItem {
	id: string;
	chain: string;
	contract?: string | null;
	name: string;
	description?: string | null;
	imageUrl?: string | null;
	mintUrl: string;
	priceWei?: string | null;
	supply?: number | null;
	startsAt: string;
	endsAt?: string | null;
	active: boolean;
	reminders: number;
	remindMe?: boolean | null;
}
export function ListWeb3DropsItemFromJSON(json: any): ListWeb3DropsItem {
	return ListWeb3DropsItemFromJSONTyped(json, false);
}
export function ListWeb3DropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3DropsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'chain': json['chain'],
		'contract': json['contract'] ?? undefined,
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'mintUrl': json['mintUrl'],
		'priceWei': json['priceWei'] ?? undefined,
		'supply': json['supply'] ?? undefined,
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'] ?? undefined,
		'active': json['active'],
		'reminders': json['reminders'],
		'remindMe': json['remindMe'] ?? undefined,
	};
}
export function ListWeb3DropsItemToJSON(value?: ListWeb3DropsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'chain': value.chain,
		'contract': value.contract,
		'name': value.name,
		'description': value.description,
		'imageUrl': value.imageUrl,
		'mintUrl': value.mintUrl,
		'priceWei': value.priceWei,
		'supply': value.supply,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'active': value.active,
		'reminders': value.reminders,
		'remindMe': value.remindMe,
	};
}
