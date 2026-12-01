export interface GetVaultMarketUnitEvidenceResponseScans {
	id: string;
	captureId: string;
	source: GetVaultMarketUnitEvidenceResponseScansSourceEnum;
	atIntake: boolean;
	capturedAt?: string | null;
	qualityScore?: number | null;
	longestEdgeMm?: number | null;
	/** Real geometry (a .glb), when the capture produced one. */
	modelUrl?: string | null;
	/** The item's real surface, for a category mesh. */
	textureUrl?: string | null;
	/** A turntable spin, when one was made. */
	spinUrl?: string | null;
	fidelity?: string | null;
	/** What the page can draw: the captured mesh, a texture, or only the photos. */
	render: GetVaultMarketUnitEvidenceResponseScansRenderEnum;
	photos: Array<string>;
}
export enum GetVaultMarketUnitEvidenceResponseScansSourceEnum {
	Owner = 'owner',
	Deposit = 'deposit',
	Ops = 'ops',
	GradeToVault = 'grade_to_vault',
	VaultGrading = 'vault_grading',
	GradingReturn = 'grading_return'
}/**
*/
export enum GetVaultMarketUnitEvidenceResponseScansRenderEnum {
	Photos = 'photos',
	Textured = 'textured',
	CapturedMesh = 'captured_mesh'
}
export function GetVaultMarketUnitEvidenceResponseScansFromJSON(json: any): GetVaultMarketUnitEvidenceResponseScans {
	return GetVaultMarketUnitEvidenceResponseScansFromJSONTyped(json, false);
}
export function GetVaultMarketUnitEvidenceResponseScansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponseScans {
	if (json == null) return json;
	return {
		'id': json['id'],
		'captureId': json['captureId'],
		'source': json['source'],
		'atIntake': json['atIntake'],
		'capturedAt': json['capturedAt'] ?? undefined,
		'qualityScore': json['qualityScore'] ?? undefined,
		'longestEdgeMm': json['longestEdgeMm'] ?? undefined,
		'modelUrl': json['modelUrl'] ?? undefined,
		'textureUrl': json['textureUrl'] ?? undefined,
		'spinUrl': json['spinUrl'] ?? undefined,
		'fidelity': json['fidelity'] ?? undefined,
		'render': json['render'],
		'photos': json['photos'],
	};
}
export function GetVaultMarketUnitEvidenceResponseScansToJSON(value?: GetVaultMarketUnitEvidenceResponseScans | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'captureId': value.captureId,
		'source': value.source,
		'atIntake': value.atIntake,
		'capturedAt': value.capturedAt,
		'qualityScore': value.qualityScore,
		'longestEdgeMm': value.longestEdgeMm,
		'modelUrl': value.modelUrl,
		'textureUrl': value.textureUrl,
		'spinUrl': value.spinUrl,
		'fidelity': value.fidelity,
		'render': value.render,
		'photos': value.photos,
	};
}
