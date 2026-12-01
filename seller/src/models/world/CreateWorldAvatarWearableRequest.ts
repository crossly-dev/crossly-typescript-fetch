export interface CreateWorldAvatarWearableRequest {
	slug: string;
	name: string;
	slot: CreateWorldAvatarWearableRequestSlotEnum;
	meshProfile: string;
	/**
	 * A STRING on the wire. COSM is a bigint with six decimals, and a
	 * JSON number loses precision past about nine billion COSM.
	 */
	priceBaseUnits: string;
	meshParams?: { [key: string]: any; };
	description?: string;
	previewImageUrl?: string;
	maxSupply?: number | null;
}
export enum CreateWorldAvatarWearableRequestSlotEnum {
	Head = 'avatar_head',
	Body = 'avatar_body',
	Outer = 'avatar_outer',
	Legs = 'avatar_legs',
	Feet = 'avatar_feet',
	Back = 'avatar_back'
}
export function CreateWorldAvatarWearableRequestFromJSON(json: any): CreateWorldAvatarWearableRequest {
	return CreateWorldAvatarWearableRequestFromJSONTyped(json, false);
}
export function CreateWorldAvatarWearableRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarWearableRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'name': json['name'],
		'slot': json['slot'],
		'meshProfile': json['meshProfile'],
		'priceBaseUnits': json['priceBaseUnits'],
		'meshParams': json['meshParams'] ?? undefined,
		'description': json['description'] ?? undefined,
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
	};
}
export function CreateWorldAvatarWearableRequestToJSON(value?: CreateWorldAvatarWearableRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'name': value.name,
		'slot': value.slot,
		'meshProfile': value.meshProfile,
		'priceBaseUnits': value.priceBaseUnits,
		'meshParams': value.meshParams,
		'description': value.description,
		'previewImageUrl': value.previewImageUrl,
		'maxSupply': value.maxSupply,
	};
}
