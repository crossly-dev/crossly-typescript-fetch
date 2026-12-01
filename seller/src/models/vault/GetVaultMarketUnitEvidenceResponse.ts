import { exists } from '../../runtime.ts';
import { GetVaultMarketUnitEvidenceResponseGrades, GetVaultMarketUnitEvidenceResponseGradesFromJSON, GetVaultMarketUnitEvidenceResponseGradesToJSON } from './GetVaultMarketUnitEvidenceResponseGrades.ts';
import { GetVaultMarketUnitEvidenceResponseModel, GetVaultMarketUnitEvidenceResponseModelFromJSON, GetVaultMarketUnitEvidenceResponseModelToJSON } from './GetVaultMarketUnitEvidenceResponseModel.ts';
import { GetVaultMarketUnitEvidenceResponseScans, GetVaultMarketUnitEvidenceResponseScansFromJSON, GetVaultMarketUnitEvidenceResponseScansToJSON } from './GetVaultMarketUnitEvidenceResponseScans.ts';
import { GetVaultMarketUnitEvidenceResponseSummary, GetVaultMarketUnitEvidenceResponseSummaryFromJSON, GetVaultMarketUnitEvidenceResponseSummaryToJSON } from './GetVaultMarketUnitEvidenceResponseSummary.ts';
export interface GetVaultMarketUnitEvidenceResponse {
	vaultItemId: string;
	scans: Array<GetVaultMarketUnitEvidenceResponseScans>;
	grades: Array<GetVaultMarketUnitEvidenceResponseGrades>;
	model?: GetVaultMarketUnitEvidenceResponseModel | null;
	summary: GetVaultMarketUnitEvidenceResponseSummary;
}
export function GetVaultMarketUnitEvidenceResponseFromJSON(json: any): GetVaultMarketUnitEvidenceResponse {
	return GetVaultMarketUnitEvidenceResponseFromJSONTyped(json, false);
}
export function GetVaultMarketUnitEvidenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitEvidenceResponse {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'scans': ((json['scans'] as Array<any>).map(GetVaultMarketUnitEvidenceResponseScansFromJSON)),
		'grades': ((json['grades'] as Array<any>).map(GetVaultMarketUnitEvidenceResponseGradesFromJSON)),
		'model': !exists(json, 'model') ? undefined : GetVaultMarketUnitEvidenceResponseModelFromJSON(json['model']),
		'summary': GetVaultMarketUnitEvidenceResponseSummaryFromJSON(json['summary']),
	};
}
export function GetVaultMarketUnitEvidenceResponseToJSON(value?: GetVaultMarketUnitEvidenceResponse | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'scans': ((value.scans as Array<any>).map(GetVaultMarketUnitEvidenceResponseScansToJSON)),
		'grades': ((value.grades as Array<any>).map(GetVaultMarketUnitEvidenceResponseGradesToJSON)),
		'model': GetVaultMarketUnitEvidenceResponseModelToJSON(value.model),
		'summary': GetVaultMarketUnitEvidenceResponseSummaryToJSON(value.summary),
	};
}
