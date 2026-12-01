export interface ListWalletDefaultsItemOverrides {
	refKind: ListWalletDefaultsItemOverridesRefKindEnum;
	refKey: string;
	walletId: string;
	updatedAt: string;
}
export enum ListWalletDefaultsItemOverridesRefKindEnum {
	Game = 'game',
	Collection = 'collection'
}
export function ListWalletDefaultsItemOverridesFromJSON(json: any): ListWalletDefaultsItemOverrides {
	return ListWalletDefaultsItemOverridesFromJSONTyped(json, false);
}
export function ListWalletDefaultsItemOverridesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItemOverrides {
	if (json == null) return json;
	return {
		'refKind': json['refKind'],
		'refKey': json['refKey'],
		'walletId': json['walletId'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListWalletDefaultsItemOverridesToJSON(value?: ListWalletDefaultsItemOverrides | null): any {
	if (value == null) return value;
	return {
		'refKind': value.refKind,
		'refKey': value.refKey,
		'walletId': value.walletId,
		'updatedAt': value.updatedAt,
	};
}
