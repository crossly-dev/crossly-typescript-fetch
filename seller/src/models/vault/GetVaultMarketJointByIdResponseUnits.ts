export interface GetVaultMarketJointByIdResponseUnits {
	vaultItemId: string;
	name: string;
	imageUrl?: string | null;
	grade?: string | null;
	condition: string;
	bookKey?: string | null;
	ownerUserId: string;
	ownerName: string;
	mine: boolean;
	onBook: boolean;
	markCents?: number | null;
	valueCents: number;
	valueSource: GetVaultMarketJointByIdResponseUnitsValueSourceEnum;
}
export enum GetVaultMarketJointByIdResponseUnitsValueSourceEnum {
	None = 'none',
	Mark = 'mark',
	Insured = 'insured',
	Declared = 'declared'
}
export function GetVaultMarketJointByIdResponseUnitsFromJSON(json: any): GetVaultMarketJointByIdResponseUnits {
	return GetVaultMarketJointByIdResponseUnitsFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseUnits {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'condition': json['condition'],
		'bookKey': json['bookKey'] ?? undefined,
		'ownerUserId': json['ownerUserId'],
		'ownerName': json['ownerName'],
		'mine': json['mine'],
		'onBook': json['onBook'],
		'markCents': json['markCents'] ?? undefined,
		'valueCents': json['valueCents'],
		'valueSource': json['valueSource'],
	};
}
export function GetVaultMarketJointByIdResponseUnitsToJSON(value?: GetVaultMarketJointByIdResponseUnits | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'condition': value.condition,
		'bookKey': value.bookKey,
		'ownerUserId': value.ownerUserId,
		'ownerName': value.ownerName,
		'mine': value.mine,
		'onBook': value.onBook,
		'markCents': value.markCents,
		'valueCents': value.valueCents,
		'valueSource': value.valueSource,
	};
}
