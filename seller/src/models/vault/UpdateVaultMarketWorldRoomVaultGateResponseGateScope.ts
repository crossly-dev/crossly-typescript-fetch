export interface UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
	kind: UpdateVaultMarketWorldRoomVaultGateResponseGateScopeKindEnum;
	/** product: the catalogue sku id; bullion: the family slug; category: the category slug. */
	ref: string;
	label?: string | null;
}
export enum UpdateVaultMarketWorldRoomVaultGateResponseGateScopeKindEnum {
	Category = 'category',
	Product = 'product',
	Bullion = 'bullion'
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSON(json: any): UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
	return UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped(json, false);
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketWorldRoomVaultGateResponseGateScope {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'ref': json['ref'],
		'label': json['label'] ?? undefined,
	};
}
export function UpdateVaultMarketWorldRoomVaultGateResponseGateScopeToJSON(value?: UpdateVaultMarketWorldRoomVaultGateResponseGateScope | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'ref': value.ref,
		'label': value.label,
	};
}
