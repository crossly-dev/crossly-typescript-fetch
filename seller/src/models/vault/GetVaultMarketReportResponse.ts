import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketReportResponseGradePremiums,
  GetVaultMarketReportResponseGradePremiumsFromJSON,
  GetVaultMarketReportResponseGradePremiumsFromJSONTyped,
  GetVaultMarketReportResponseGradePremiumsToJSON,
} from './GetVaultMarketReportResponseGradePremiums.ts';
import {
  GetVaultMarketReportResponseIndexes,
  GetVaultMarketReportResponseIndexesFromJSON,
  GetVaultMarketReportResponseIndexesFromJSONTyped,
  GetVaultMarketReportResponseIndexesToJSON,
} from './GetVaultMarketReportResponseIndexes.ts';
import {
  GetVaultMarketReportResponseMostLent,
  GetVaultMarketReportResponseMostLentFromJSON,
  GetVaultMarketReportResponseMostLentFromJSONTyped,
  GetVaultMarketReportResponseMostLentToJSON,
} from './GetVaultMarketReportResponseMostLent.ts';
import {
  GetVaultMarketReportResponsePrintable,
  GetVaultMarketReportResponsePrintableFromJSON,
  GetVaultMarketReportResponsePrintableFromJSONTyped,
  GetVaultMarketReportResponsePrintableToJSON,
} from './GetVaultMarketReportResponsePrintable.ts';
import {
  GetVaultMarketReportResponseRisers,
  GetVaultMarketReportResponseRisersFromJSON,
  GetVaultMarketReportResponseRisersFromJSONTyped,
  GetVaultMarketReportResponseRisersToJSON,
} from './GetVaultMarketReportResponseRisers.ts';
import {
  GetVaultMarketReportResponseTotals,
  GetVaultMarketReportResponseTotalsFromJSON,
  GetVaultMarketReportResponseTotalsFromJSONTyped,
  GetVaultMarketReportResponseTotalsToJSON,
} from './GetVaultMarketReportResponseTotals.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface GetVaultMarketReportResponse {
  quarter: string;
  label: string;
  range: StartEnd;
  inProgress: boolean;
  generatedAt: string;
  totals: GetVaultMarketReportResponseTotals;
  indexes: Array<GetVaultMarketReportResponseIndexes>;
  risers: Array<GetVaultMarketReportResponseRisers>;
  fallers: Array<GetVaultMarketReportResponseRisers>;
  mostLent: Array<GetVaultMarketReportResponseMostLent>;
  gradePremiums: Array<GetVaultMarketReportResponseGradePremiums>;
  method: Array<string>;
  printable: GetVaultMarketReportResponsePrintable;
  quarters: Array<string>;
}

export function GetVaultMarketReportResponseFromJSON(json: any): GetVaultMarketReportResponse {
  return GetVaultMarketReportResponseFromJSONTyped(json, false);
}

export function GetVaultMarketReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketReportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quarter': json['quarter'],
    'label': json['label'],
    'range': StartEndFromJSON(json['range']),
    'inProgress': json['inProgress'],
    'generatedAt': json['generatedAt'],
    'totals': GetVaultMarketReportResponseTotalsFromJSON(json['totals']),
    'indexes': ((json['indexes'] as Array<any>).map(GetVaultMarketReportResponseIndexesFromJSON)),
    'risers': ((json['risers'] as Array<any>).map(GetVaultMarketReportResponseRisersFromJSON)),
    'fallers': ((json['fallers'] as Array<any>).map(GetVaultMarketReportResponseRisersFromJSON)),
    'mostLent': ((json['mostLent'] as Array<any>).map(GetVaultMarketReportResponseMostLentFromJSON)),
    'gradePremiums': ((json['gradePremiums'] as Array<any>).map(GetVaultMarketReportResponseGradePremiumsFromJSON)),
    'method': json['method'],
    'printable': GetVaultMarketReportResponsePrintableFromJSON(json['printable']),
    'quarters': json['quarters'],
  };
}

export function GetVaultMarketReportResponseToJSON(value?: GetVaultMarketReportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quarter': value.quarter,
    'label': value.label,
    'range': StartEndToJSON(value.range),
    'inProgress': value.inProgress,
    'generatedAt': value.generatedAt,
    'totals': GetVaultMarketReportResponseTotalsToJSON(value.totals),
    'indexes': ((value.indexes as Array<any>).map(GetVaultMarketReportResponseIndexesToJSON)),
    'risers': ((value.risers as Array<any>).map(GetVaultMarketReportResponseRisersToJSON)),
    'fallers': ((value.fallers as Array<any>).map(GetVaultMarketReportResponseRisersToJSON)),
    'mostLent': ((value.mostLent as Array<any>).map(GetVaultMarketReportResponseMostLentToJSON)),
    'gradePremiums': ((value.gradePremiums as Array<any>).map(GetVaultMarketReportResponseGradePremiumsToJSON)),
    'method': value.method,
    'printable': GetVaultMarketReportResponsePrintableToJSON(value.printable),
    'quarters': value.quarters,
  };
}

