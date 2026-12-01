export interface GetBuyerHomePetResponseDataPets {
	kind: GetBuyerHomePetResponseDataPetsKindEnum;
	name: string;
	blurb: string;
	owned: boolean;
	earnedAt?: string | null;
	/** How to earn it, in words, and which ways are already done. */
	howToEarn: string;
	ways: Array<{ [key: string]: any; }>;
	/** Yours while you hold an NFT whose collection declares it (a `pet` capability) -- not earned, so it goes with the token. */
	fromNft?: boolean | null;
}
export enum GetBuyerHomePetResponseDataPetsKindEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function GetBuyerHomePetResponseDataPetsFromJSON(json: any): GetBuyerHomePetResponseDataPets {
	return GetBuyerHomePetResponseDataPetsFromJSONTyped(json, false);
}
export function GetBuyerHomePetResponseDataPetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePetResponseDataPets {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'blurb': json['blurb'],
		'owned': json['owned'],
		'earnedAt': json['earnedAt'] ?? undefined,
		'howToEarn': json['howToEarn'],
		'ways': json['ways'],
		'fromNft': json['fromNft'] ?? undefined,
	};
}
export function GetBuyerHomePetResponseDataPetsToJSON(value?: GetBuyerHomePetResponseDataPets | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'blurb': value.blurb,
		'owned': value.owned,
		'earnedAt': value.earnedAt,
		'howToEarn': value.howToEarn,
		'ways': value.ways,
		'fromNft': value.fromNft,
	};
}
