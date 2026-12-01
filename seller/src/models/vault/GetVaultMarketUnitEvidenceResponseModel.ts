/** The best 3D view of the unit: a captured mesh first, then a texture. */
export interface GetVaultMarketUnitEvidenceResponseModel {
	kind: GetVaultMarketUnitEvidenceResponseModelKindEnum;
	url: string;
	longestEdgeMm?: number | null;
}
export enum GetVaultMarketUnitEvidenceResponseModelKindEnum {
	Textured = 'textured',
	CapturedMesh = 'captured_mesh'
}
export function GetVaultMarketUnitEvidenceResponseModelFromJSON(json: any): GetVaultMarketUnitEvidenceResponseModel {
	return GetVaultMarketUnitEvidenceResponseModelFromJSONTyped(json, false);
}
export function GetVaultMarketUnitEvidenceResponseModelFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponseModel {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'url': json['url'],
		'longestEdgeMm': json['longestEdgeMm'] ?? undefined,
	};
}
export function GetVaultMarketUnitEvidenceResponseModelToJSON(value?: GetVaultMarketUnitEvidenceResponseModel | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'url': value.url,
		'longestEdgeMm': value.longestEdgeMm,
	};
}
