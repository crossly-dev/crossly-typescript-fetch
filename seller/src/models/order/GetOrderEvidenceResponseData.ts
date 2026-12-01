import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderEvidenceResponseDataArrival,
  GetOrderEvidenceResponseDataArrivalFromJSON,
  GetOrderEvidenceResponseDataArrivalFromJSONTyped,
  GetOrderEvidenceResponseDataArrivalToJSON,
} from './GetOrderEvidenceResponseDataArrival.ts';
import {
  GetOrderEvidenceResponseDataCaptures,
  GetOrderEvidenceResponseDataCapturesFromJSON,
  GetOrderEvidenceResponseDataCapturesFromJSONTyped,
  GetOrderEvidenceResponseDataCapturesToJSON,
} from './GetOrderEvidenceResponseDataCaptures.ts';
import {
  GetOrderEvidenceResponseDataGrade,
  GetOrderEvidenceResponseDataGradeFromJSON,
  GetOrderEvidenceResponseDataGradeFromJSONTyped,
  GetOrderEvidenceResponseDataGradeToJSON,
} from './GetOrderEvidenceResponseDataGrade.ts';
import {
  GetOrderEvidenceResponseDataPacking,
  GetOrderEvidenceResponseDataPackingFromJSON,
  GetOrderEvidenceResponseDataPackingFromJSONTyped,
  GetOrderEvidenceResponseDataPackingToJSON,
} from './GetOrderEvidenceResponseDataPacking.ts';
import {
  GetOrderEvidenceResponseDataSeal,
  GetOrderEvidenceResponseDataSealFromJSON,
  GetOrderEvidenceResponseDataSealFromJSONTyped,
  GetOrderEvidenceResponseDataSealToJSON,
} from './GetOrderEvidenceResponseDataSeal.ts';
import {
  GetOrderEvidenceResponseDataUnits,
  GetOrderEvidenceResponseDataUnitsFromJSON,
  GetOrderEvidenceResponseDataUnitsFromJSONTyped,
  GetOrderEvidenceResponseDataUnitsToJSON,
} from './GetOrderEvidenceResponseDataUnits.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grade': GetOrderEvidenceResponseDataGradeToJSON(value.grade),
    'captures': ((value.captures as Array<any>).map(GetOrderEvidenceResponseDataCapturesToJSON)),
    'seal': GetOrderEvidenceResponseDataSealToJSON(value.seal),
    'packing': GetOrderEvidenceResponseDataPackingToJSON(value.packing),
    'arrival': GetOrderEvidenceResponseDataArrivalToJSON(value.arrival),
    'units': ((value.units as Array<any>).map(GetOrderEvidenceResponseDataUnitsToJSON)),
  };
}

