import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldJobResponseDataAppraisals,
  GetWorldJobResponseDataAppraisalsFromJSON,
  GetWorldJobResponseDataAppraisalsFromJSONTyped,
  GetWorldJobResponseDataAppraisalsToJSON,
} from './GetWorldJobResponseDataAppraisals.ts';
import {
  GetWorldJobResponseDataMine,
  GetWorldJobResponseDataMineFromJSON,
  GetWorldJobResponseDataMineFromJSONTyped,
  GetWorldJobResponseDataMineToJSON,
} from './GetWorldJobResponseDataMine.ts';
import {
  ListJobShiftsItem,
  ListJobShiftsItemFromJSON,
  ListJobShiftsItemFromJSONTyped,
  ListJobShiftsItemToJSON,
} from '../common/ListJobShiftsItem.ts';

export interface GetWorldJobResponseData {
  shifts: Array<ListJobShiftsItem>;
  appraisals: Array<GetWorldJobResponseDataAppraisals>;
  mine: GetWorldJobResponseDataMine;
  payOn: boolean;
  payNote?: string | null;
}

export function GetWorldJobResponseDataFromJSON(json: any): GetWorldJobResponseData {
  return GetWorldJobResponseDataFromJSONTyped(json, false);
}

export function GetWorldJobResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shifts': ((json['shifts'] as Array<any>).map(ListJobShiftsItemFromJSON)),
    'appraisals': ((json['appraisals'] as Array<any>).map(GetWorldJobResponseDataAppraisalsFromJSON)),
    'mine': GetWorldJobResponseDataMineFromJSON(json['mine']),
    'payOn': json['payOn'],
    'payNote': !exists(json, 'payNote') ? undefined : json['payNote'],
  };
}

export function GetWorldJobResponseDataToJSON(value?: GetWorldJobResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shifts': ((value.shifts as Array<any>).map(ListJobShiftsItemToJSON)),
    'appraisals': ((value.appraisals as Array<any>).map(GetWorldJobResponseDataAppraisalsToJSON)),
    'mine': GetWorldJobResponseDataMineToJSON(value.mine),
    'payOn': value.payOn,
    'payNote': value.payNote,
  };
}

