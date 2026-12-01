import { exists, mapValues } from '../../runtime.ts';
import {
  GetPrintMailEstimateResponseDataCredential,
  GetPrintMailEstimateResponseDataCredentialFromJSON,
  GetPrintMailEstimateResponseDataCredentialFromJSONTyped,
  GetPrintMailEstimateResponseDataCredentialToJSON,
} from './GetPrintMailEstimateResponseDataCredential.ts';
import {
  GetPrintMailEstimateResponseDataEstimates,
  GetPrintMailEstimateResponseDataEstimatesFromJSON,
  GetPrintMailEstimateResponseDataEstimatesFromJSONTyped,
  GetPrintMailEstimateResponseDataEstimatesToJSON,
} from './GetPrintMailEstimateResponseDataEstimates.ts';

export interface GetPrintMailEstimateResponseData {
  lookbookId: string;
  pieces: number;
  credential?: GetPrintMailEstimateResponseDataCredential | null;
  /**
   * One per format the account's provider prints (or the one asked for).
   */
  estimates: Array<GetPrintMailEstimateResponseDataEstimates>;
  /**
   * Why the numbers are estimates, in one line.
   */
  basis: string;
}

export function GetPrintMailEstimateResponseDataFromJSON(json: any): GetPrintMailEstimateResponseData {
  return GetPrintMailEstimateResponseDataFromJSONTyped(json, false);
}

export function GetPrintMailEstimateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lookbookId': json['lookbookId'],
    'pieces': json['pieces'],
    'credential': !exists(json, 'credential') ? undefined : GetPrintMailEstimateResponseDataCredentialFromJSON(json['credential']),
    'estimates': ((json['estimates'] as Array<any>).map(GetPrintMailEstimateResponseDataEstimatesFromJSON)),
    'basis': json['basis'],
  };
}

export function GetPrintMailEstimateResponseDataToJSON(value?: GetPrintMailEstimateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lookbookId': value.lookbookId,
    'pieces': value.pieces,
    'credential': GetPrintMailEstimateResponseDataCredentialToJSON(value.credential),
    'estimates': ((value.estimates as Array<any>).map(GetPrintMailEstimateResponseDataEstimatesToJSON)),
    'basis': value.basis,
  };
}

