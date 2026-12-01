import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHallLoanResponseDataEligible,
  GetWorldHallLoanResponseDataEligibleFromJSON,
  GetWorldHallLoanResponseDataEligibleFromJSONTyped,
  GetWorldHallLoanResponseDataEligibleToJSON,
} from './GetWorldHallLoanResponseDataEligible.ts';
import {
  GetWorldHallLoanResponseDataExhibition,
  GetWorldHallLoanResponseDataExhibitionFromJSON,
  GetWorldHallLoanResponseDataExhibitionFromJSONTyped,
  GetWorldHallLoanResponseDataExhibitionToJSON,
} from './GetWorldHallLoanResponseDataExhibition.ts';
import {
  GetWorldHallLoanResponseDataLoans,
  GetWorldHallLoanResponseDataLoansFromJSON,
  GetWorldHallLoanResponseDataLoansFromJSONTyped,
  GetWorldHallLoanResponseDataLoansToJSON,
} from './GetWorldHallLoanResponseDataLoans.ts';

export interface GetWorldHallLoanResponseData {
  exhibition: GetWorldHallLoanResponseDataExhibition;
  perMember: number;
  loans: Array<GetWorldHallLoanResponseDataLoans>;
  eligible: Array<GetWorldHallLoanResponseDataEligible>;
}

export function GetWorldHallLoanResponseDataFromJSON(json: any): GetWorldHallLoanResponseData {
  return GetWorldHallLoanResponseDataFromJSONTyped(json, false);
}

export function GetWorldHallLoanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibition': GetWorldHallLoanResponseDataExhibitionFromJSON(json['exhibition']),
    'perMember': json['perMember'],
    'loans': ((json['loans'] as Array<any>).map(GetWorldHallLoanResponseDataLoansFromJSON)),
    'eligible': ((json['eligible'] as Array<any>).map(GetWorldHallLoanResponseDataEligibleFromJSON)),
  };
}

export function GetWorldHallLoanResponseDataToJSON(value?: GetWorldHallLoanResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibition': GetWorldHallLoanResponseDataExhibitionToJSON(value.exhibition),
    'perMember': value.perMember,
    'loans': ((value.loans as Array<any>).map(GetWorldHallLoanResponseDataLoansToJSON)),
    'eligible': ((value.eligible as Array<any>).map(GetWorldHallLoanResponseDataEligibleToJSON)),
  };
}

