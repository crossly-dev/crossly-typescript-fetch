import { exists } from '../../runtime.ts';
import { GetOrderEvidenceResponseDataArrival, GetOrderEvidenceResponseDataArrivalFromJSON, GetOrderEvidenceResponseDataArrivalToJSON } from './GetOrderEvidenceResponseDataArrival.ts';
import { GetOrderEvidenceResponseDataCaptures, GetOrderEvidenceResponseDataCapturesFromJSON, GetOrderEvidenceResponseDataCapturesToJSON } from './GetOrderEvidenceResponseDataCaptures.ts';
import { GetOrderEvidenceResponseDataGrade, GetOrderEvidenceResponseDataGradeFromJSON, GetOrderEvidenceResponseDataGradeToJSON } from './GetOrderEvidenceResponseDataGrade.ts';
import { GetOrderEvidenceResponseDataPacking, GetOrderEvidenceResponseDataPackingFromJSON, GetOrderEvidenceResponseDataPackingToJSON } from './GetOrderEvidenceResponseDataPacking.ts';
import { GetOrderEvidenceResponseDataSeal, GetOrderEvidenceResponseDataSealFromJSON, GetOrderEvidenceResponseDataSealToJSON } from './GetOrderEvidenceResponseDataSeal.ts';
import { GetOrderEvidenceResponseDataUnits, GetOrderEvidenceResponseDataUnitsFromJSON, GetOrderEvidenceResponseDataUnitsToJSON } from './GetOrderEvidenceResponseDataUnits.ts';
export interface GetOrderEvidenceResponseData {
	grade: GetOrderEvidenceResponseDataGrade;
	captures: Array<GetOrderEvidenceResponseDataCaptures>;
	seal: GetOrderEvidenceResponseDataSeal;
	packing?: GetOrderEvidenceResponseDataPacking | null;
	arrival: GetOrderEvidenceResponseDataArrival;
	units: Array<GetOrderEvidenceResponseDataUnits>;
}
export function GetOrderEvidenceResponseDataFromJSON(json: any): GetOrderEvidenceResponseData {
	return GetOrderEvidenceResponseDataFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseData {
	if (json == null) return json;
	return {
		'grade': GetOrderEvidenceResponseDataGradeFromJSON(json['grade']),
		'captures': ((json['captures'] as Array<any>).map(GetOrderEvidenceResponseDataCapturesFromJSON)),
		'seal': GetOrderEvidenceResponseDataSealFromJSON(json['seal']),
		'packing': !exists(json, 'packing') ? undefined : GetOrderEvidenceResponseDataPackingFromJSON(json['packing']),
		'arrival': GetOrderEvidenceResponseDataArrivalFromJSON(json['arrival']),
		'units': ((json['units'] as Array<any>).map(GetOrderEvidenceResponseDataUnitsFromJSON)),
	};
}
export function GetOrderEvidenceResponseDataToJSON(value?: GetOrderEvidenceResponseData | null): any {
	if (value == null) return value;
	return {
		'grade': GetOrderEvidenceResponseDataGradeToJSON(value.grade),
		'captures': ((value.captures as Array<any>).map(GetOrderEvidenceResponseDataCapturesToJSON)),
		'seal': GetOrderEvidenceResponseDataSealToJSON(value.seal),
		'packing': GetOrderEvidenceResponseDataPackingToJSON(value.packing),
		'arrival': GetOrderEvidenceResponseDataArrivalToJSON(value.arrival),
		'units': ((value.units as Array<any>).map(GetOrderEvidenceResponseDataUnitsToJSON)),
	};
}
