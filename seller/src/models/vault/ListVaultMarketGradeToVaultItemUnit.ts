export interface ListVaultMarketGradeToVaultItemUnit {
	id: string;
	status: string;
	gradeKey?: string | null;
	bookKey?: string | null;
}
export function ListVaultMarketGradeToVaultItemUnitFromJSON(json: any): ListVaultMarketGradeToVaultItemUnit {
	return ListVaultMarketGradeToVaultItemUnitFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemUnit {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
	};
}
export function ListVaultMarketGradeToVaultItemUnitToJSON(value?: ListVaultMarketGradeToVaultItemUnit | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'gradeKey': value.gradeKey,
		'bookKey': value.bookKey,
	};
}
